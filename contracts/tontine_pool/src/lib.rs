#![no_std]
use soroban_sdk::{
    contract, contracterror, contractimpl, contracttype, token, Address, Env, Map, Vec,
};

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum Error {
    AlreadyInitialized = 1,
    NotInitialized = 2,
    Unauthorized = 3,
    InvalidRound = 4,
    InsufficientBond = 5,
    RoundNotComplete = 6,
    MemberAlreadyRegistered = 7,
    PoolFull = 8,
    DefaulterDetected = 9,
}

#[contracttype]
#[derive(Clone, Copy, Debug, Eq, PartialEq)]
pub enum PoolStatus {
    Registering = 0,
    BondLocked = 1,
    Active = 2,
    Completed = 3,
}

#[contracttype]
#[derive(Clone)]
pub struct MemberRecord {
    pub address: Address,
    pub payout_round: u32,
    pub bond_amount: i128,
    pub guarantor: Option<Address>,
    pub rounds_paid: u32,
    pub has_received_payout: bool,
    pub is_slashed: bool,
}

#[contracttype]
#[derive(Clone)]
pub struct PoolConfig {
    pub admin: Address,
    pub token: Address, // Stellar USDC Asset Contract
    pub contribution_per_round: i128,
    pub total_rounds: u32,
    pub current_round: u32,
    pub cadence_seconds: u64,
    pub last_payout_timestamp: u64,
    pub status: PoolStatus,
}

const CONFIG_KEY: &str = "CONFIG";
const MEMBERS_KEY: &str = "MEMBERS";
const ROTATION_KEY: &str = "ROTATION"; // Maps round_number -> Member Address

#[contract]
pub struct KwezeTontinePool;

#[contractimpl]
impl KwezeTontinePool {
    /// Initialize a new sovereign community savings circle on Stellar
    pub fn initialize(
        env: Env,
        admin: Address,
        token: Address,
        contribution_per_round: i128,
        total_rounds: u32,
        cadence_seconds: u64,
    ) -> Result<(), Error> {
        if env.storage().instance().has(&CONFIG_KEY) {
            return Err(Error::AlreadyInitialized);
        }

        admin.require_auth();

        let config = PoolConfig {
            admin,
            token,
            contribution_per_round,
            total_rounds,
            current_round: 1,
            cadence_seconds,
            last_payout_timestamp: env.ledger().timestamp(),
            status: PoolStatus::Registering,
        };

        env.storage().instance().set(&CONFIG_KEY, &config);
        Ok(())
    }

    /// Register a member with an optional Guarantor for social collateral
    pub fn register_member(
        env: Env,
        member: Address,
        guarantor: Option<Address>,
    ) -> Result<(), Error> {
        member.require_auth();

        let mut config: PoolConfig = env
            .storage()
            .instance()
            .get(&CONFIG_KEY)
            .ok_or(Error::NotInitialized)?;

        let mut members: Map<Address, MemberRecord> = env
            .storage()
            .instance()
            .get(&MEMBERS_KEY)
            .unwrap_or_else(|| Map::new(&env));

        if members.contains_key(member.clone()) {
            return Err(Error::MemberAlreadyRegistered);
        }

        let record = MemberRecord {
            address: member.clone(),
            payout_round: 0,
            bond_amount: 0,
            guarantor,
            rounds_paid: 0,
            has_received_payout: false,
            is_slashed: false,
        };

        members.set(member, record);
        env.storage().instance().set(&MEMBERS_KEY, &members);
        Ok(())
    }

    /// Deposit upfront skin-in-the-game security bond (1x contribution)
    pub fn deposit_security_bond(env: Env, member: Address) -> Result<(), Error> {
        member.require_auth();

        let config: PoolConfig = env
            .storage()
            .instance()
            .get(&CONFIG_KEY)
            .ok_or(Error::NotInitialized)?;

        let mut members: Map<Address, MemberRecord> = env
            .storage()
            .instance()
            .get(&MEMBERS_KEY)
            .ok_or(Error::NotInitialized)?;

        let mut record = members.get(member.clone()).ok_or(Error::Unauthorized)?;

        // Transfer USDC from member to contract escrow
        let client = token::Client::new(&env, &config.token);
        client.transfer(
            &member,
            &env.current_contract_address(),
            &config.contribution_per_round,
        );

        record.bond_amount = config.contribution_per_round;
        members.set(member, record);
        env.storage().instance().set(&MEMBERS_KEY, &members);
        Ok(())
    }

    /// Contribute the weekly amount for the current round
    pub fn contribute_round(env: Env, member: Address, round: u32) -> Result<(), Error> {
        member.require_auth();

        let config: PoolConfig = env
            .storage()
            .instance()
            .get(&CONFIG_KEY)
            .ok_or(Error::NotInitialized)?;

        if round != config.current_round {
            return Err(Error::InvalidRound);
        }

        let mut members: Map<Address, MemberRecord> = env
            .storage()
            .instance()
            .get(&MEMBERS_KEY)
            .ok_or(Error::NotInitialized)?;

        let mut record = members.get(member.clone()).ok_or(Error::Unauthorized)?;

        // Transfer USDC contribution to pool contract
        let client = token::Client::new(&env, &config.token);
        client.transfer(
            &member,
            &env.current_contract_address(),
            &config.contribution_per_round,
        );

        record.rounds_paid += 1;
        members.set(member, record);
        env.storage().instance().set(&MEMBERS_KEY, &members);
        Ok(())
    }

    /// Disburse pot payout to the scheduled round winner with 70/30 retention rule
    pub fn disburse_payout(env: Env, caller: Address, round: u32) -> Result<(), Error> {
        caller.require_auth();

        let mut config: PoolConfig = env
            .storage()
            .instance()
            .get(&CONFIG_KEY)
            .ok_or(Error::NotInitialized)?;

        if round != config.current_round {
            return Err(Error::InvalidRound);
        }

        let rotation: Map<u32, Address> = env
            .storage()
            .instance()
            .get(&ROTATION_KEY)
            .ok_or(Error::NotInitialized)?;

        let winner_address = rotation.get(round).ok_or(Error::InvalidRound)?;

        let total_pot = config.contribution_per_round * (config.total_rounds as i128);
        let client = token::Client::new(&env, &config.token);

        // 70/30 Liquidity Retention Rule for Early Rounds (Rounds 1 to 3)
        if round <= 3 {
            let liquid_amount = (total_pot * 70) / 100;
            let retained_buffer = total_pot - liquid_amount;

            // Disburse 70% immediate liquidity to winner
            client.transfer(
                &env.current_contract_address(),
                &winner_address,
                &liquid_amount,
            );
            // 30% remains in contract escrow to automatically fund upcoming rounds
        } else {
            // Full 100% pot payout
            client.transfer(
                &env.current_contract_address(),
                &winner_address,
                &total_pot,
            );
        }

        // Advance to next round
        config.current_round += 1;
        config.last_payout_timestamp = env.ledger().timestamp();
        if config.current_round > config.total_rounds {
            config.status = PoolStatus::Completed;
        }

        env.storage().instance().set(&CONFIG_KEY, &config);
        Ok(())
    }

    /// Slashing rule: If a member fails to contribute, their upfront bond is slashed
    pub fn slash_defaulter(
        env: Env,
        caller: Address,
        defaulter: Address,
        round: u32,
    ) -> Result<(), Error> {
        caller.require_auth();

        let mut members: Map<Address, MemberRecord> = env
            .storage()
            .instance()
            .get(&MEMBERS_KEY)
            .ok_or(Error::NotInitialized)?;

        let mut record = members.get(defaulter.clone()).ok_or(Error::Unauthorized)?;

        if record.rounds_paid < round {
            record.is_slashed = true;
            record.bond_amount = 0;
            members.set(defaulter, record);
            env.storage().instance().set(&MEMBERS_KEY, &members);
        }

        Ok(())
    }
}
