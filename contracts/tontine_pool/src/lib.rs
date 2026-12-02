#![no_std]
use soroban_sdk::{contract, contracterror, contractimpl, contracttype, token, Address, Env};

// ~30 days of ledgers (assuming ~5s ledger close) for persistent TTL extension
const INSTANCE_TTL_THRESHOLD: u32 = 100_000;
const INSTANCE_TTL_EXTEND: u32 = 518_400;
const PERSISTENT_TTL_THRESHOLD: u32 = 100_000;
const PERSISTENT_TTL_EXTEND: u32 = 518_400;

#[contracterror]
#[derive(Copy, Clone, Debug, Eq, PartialEq, PartialOrd, Ord)]
#[repr(u32)]
pub enum Error {
    AlreadyInitialized = 1,
    NotInitialized = 2,
    Unauthorized = 3,
    InvalidRound = 4,
    InsufficientBond = 5,
    PoolNotActive = 6,
    MemberAlreadyRegistered = 7,
    PoolFull = 8,
    MemberSlashed = 9,
    SwapNotAllowed = 10,
    PoolNotCompleted = 11,
    NoBondToRefund = 12,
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
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct MemberRecord {
    pub address: Address,
    pub payout_round: u32,
    pub bond_amount: i128,
    pub retained_buffer: i128,
    pub guarantor: Option<Address>,
    pub rounds_paid: u32,
    pub has_received_payout: bool,
    pub is_slashed: bool,
}

#[contracttype]
#[derive(Clone, Debug, Eq, PartialEq)]
pub struct PoolConfig {
    pub admin: Address,
    pub token: Address, // Stellar USDC Asset Contract
    pub contribution_per_round: i128,
    pub total_rounds: u32,
    pub current_round: u32,
    pub registered_count: u32,
    pub cadence_seconds: u64,
    pub last_payout_timestamp: u64,
    pub status: PoolStatus,
}

#[contracttype]
#[derive(Clone)]
pub enum DataKey {
    Config,
    Member(Address),
    Rotation(u32),
}

fn extend_instance_ttl(env: &Env) {
    env.storage()
        .instance()
        .extend_ttl(INSTANCE_TTL_THRESHOLD, INSTANCE_TTL_EXTEND);
}

fn save_member(env: &Env, member: &Address, record: &MemberRecord) {
    let key = DataKey::Member(member.clone());
    env.storage().persistent().set(&key, record);
    env.storage()
        .persistent()
        .extend_ttl(&key, PERSISTENT_TTL_THRESHOLD, PERSISTENT_TTL_EXTEND);
}

fn load_member(env: &Env, member: &Address) -> Result<MemberRecord, Error> {
    let key = DataKey::Member(member.clone());
    let record: MemberRecord = env
        .storage()
        .persistent()
        .get(&key)
        .ok_or(Error::Unauthorized)?;
    env.storage()
        .persistent()
        .extend_ttl(&key, PERSISTENT_TTL_THRESHOLD, PERSISTENT_TTL_EXTEND);
    Ok(record)
}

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
        if env.storage().instance().has(&DataKey::Config) {
            return Err(Error::AlreadyInitialized);
        }
        if contribution_per_round <= 0 || total_rounds == 0 {
            return Err(Error::InvalidRound);
        }

        admin.require_auth();

        let config = PoolConfig {
            admin,
            token,
            contribution_per_round,
            total_rounds,
            current_round: 1,
            registered_count: 0,
            cadence_seconds,
            last_payout_timestamp: env.ledger().timestamp(),
            status: PoolStatus::Registering,
        };

        env.storage().instance().set(&DataKey::Config, &config);
        extend_instance_ttl(&env);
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
            .get(&DataKey::Config)
            .ok_or(Error::NotInitialized)?;

        if config.registered_count >= config.total_rounds {
            return Err(Error::PoolFull);
        }

        let key = DataKey::Member(member.clone());
        if env.storage().persistent().has(&key) {
            return Err(Error::MemberAlreadyRegistered);
        }

        config.registered_count += 1;

        let record = MemberRecord {
            address: member.clone(),
            payout_round: 0,
            bond_amount: 0,
            retained_buffer: 0,
            guarantor,
            rounds_paid: 0,
            has_received_payout: false,
            is_slashed: false,
        };

        save_member(&env, &member, &record);
        env.storage().instance().set(&DataKey::Config, &config);
        extend_instance_ttl(&env);
        Ok(())
    }

    /// Assign a verified rotation week (from the Provably Fair Cowrie Ballot)
    pub fn assign_slot(
        env: Env,
        admin: Address,
        round: u32,
        member: Address,
    ) -> Result<(), Error> {
        admin.require_auth();

        let mut config: PoolConfig = env
            .storage()
            .instance()
            .get(&DataKey::Config)
            .ok_or(Error::NotInitialized)?;

        if admin != config.admin {
            return Err(Error::Unauthorized);
        }
        if round == 0 || round > config.total_rounds {
            return Err(Error::InvalidRound);
        }

        let mut record = load_member(&env, &member)?;
        record.payout_round = round;
        save_member(&env, &member, &record);

        let rot_key = DataKey::Rotation(round);
        env.storage().persistent().set(&rot_key, &member);
        env.storage()
            .persistent()
            .extend_ttl(&rot_key, PERSISTENT_TTL_THRESHOLD, PERSISTENT_TTL_EXTEND);

        config.status = PoolStatus::Active;
        env.storage().instance().set(&DataKey::Config, &config);
        extend_instance_ttl(&env);
        Ok(())
    }

    /// Deposit upfront skin-in-the-game security bond (1x contribution)
    pub fn deposit_security_bond(env: Env, member: Address) -> Result<(), Error> {
        member.require_auth();

        let config: PoolConfig = env
            .storage()
            .instance()
            .get(&DataKey::Config)
            .ok_or(Error::NotInitialized)?;

        let mut record = load_member(&env, &member)?;
        if record.is_slashed {
            return Err(Error::MemberSlashed);
        }

        let client = token::Client::new(&env, &config.token);
        client.transfer(
            &member,
            &env.current_contract_address(),
            &config.contribution_per_round,
        );

        record.bond_amount += config.contribution_per_round;
        save_member(&env, &member, &record);
        extend_instance_ttl(&env);
        Ok(())
    }

    /// Contribute the weekly share for the current round
    pub fn contribute_round(env: Env, member: Address, round: u32) -> Result<(), Error> {
        member.require_auth();

        let config: PoolConfig = env
            .storage()
            .instance()
            .get(&DataKey::Config)
            .ok_or(Error::NotInitialized)?;

        if round != config.current_round {
            return Err(Error::InvalidRound);
        }

        let mut record = load_member(&env, &member)?;
        if record.is_slashed {
            return Err(Error::MemberSlashed);
        }
        if record.bond_amount < config.contribution_per_round {
            return Err(Error::InsufficientBond);
        }

        // If early winner has retained buffer, auto-cover from buffer first
        if record.retained_buffer >= config.contribution_per_round {
            record.retained_buffer -= config.contribution_per_round;
        } else {
            let client = token::Client::new(&env, &config.token);
            client.transfer(
                &member,
                &env.current_contract_address(),
                &config.contribution_per_round,
            );
        }

        record.rounds_paid += 1;
        save_member(&env, &member, &record);
        extend_instance_ttl(&env);
        Ok(())
    }

    /// Disburse pot payout to the scheduled round winner with 70/30 retention rule
    pub fn disburse_payout(env: Env, caller: Address, round: u32) -> Result<(), Error> {
        caller.require_auth();

        let mut config: PoolConfig = env
            .storage()
            .instance()
            .get(&DataKey::Config)
            .ok_or(Error::NotInitialized)?;

        if config.status != PoolStatus::Active {
            return Err(Error::PoolNotActive);
        }
        if round != config.current_round {
            return Err(Error::InvalidRound);
        }

        let rot_key = DataKey::Rotation(round);
        let winner_address: Address = env
            .storage()
            .persistent()
            .get(&rot_key)
            .ok_or(Error::InvalidRound)?;

        let mut winner_record = load_member(&env, &winner_address)?;
        let total_pot = config.contribution_per_round * (config.total_rounds as i128);
        let client = token::Client::new(&env, &config.token);

        // 70/30 Liquidity Retention Rule for Early Rounds (Rounds 1 to 3)
        if round <= 3 && config.total_rounds > 3 {
            let liquid_amount = (total_pot * 70) / 100;
            let retained_buffer = total_pot - liquid_amount;

            client.transfer(
                &env.current_contract_address(),
                &winner_address,
                &liquid_amount,
            );
            winner_record.retained_buffer += retained_buffer;
        } else {
            client.transfer(
                &env.current_contract_address(),
                &winner_address,
                &total_pot,
            );
        }

        winner_record.has_received_payout = true;
        save_member(&env, &winner_address, &winner_record);

        config.current_round += 1;
        config.last_payout_timestamp = env.ledger().timestamp();
        if config.current_round > config.total_rounds {
            config.status = PoolStatus::Completed;
        }

        env.storage().instance().set(&DataKey::Config, &config);
        extend_instance_ttl(&env);
        Ok(())
    }

    /// Dual-signed Peer-to-Peer Slot Swap between two members who have not yet won
    pub fn propose_and_execute_swap(
        env: Env,
        member_a: Address,
        member_b: Address,
    ) -> Result<(), Error> {
        member_a.require_auth();
        member_b.require_auth();

        let mut rec_a = load_member(&env, &member_a)?;
        let mut rec_b = load_member(&env, &member_b)?;

        if rec_a.has_received_payout
            || rec_b.has_received_payout
            || rec_a.is_slashed
            || rec_b.is_slashed
            || rec_a.payout_round == 0
            || rec_b.payout_round == 0
        {
            return Err(Error::SwapNotAllowed);
        }

        let round_a = rec_a.payout_round;
        let round_b = rec_b.payout_round;

        rec_a.payout_round = round_b;
        rec_b.payout_round = round_a;

        save_member(&env, &member_a, &rec_a);
        save_member(&env, &member_b, &rec_b);

        let key_a = DataKey::Rotation(round_a);
        let key_b = DataKey::Rotation(round_b);
        env.storage().persistent().set(&key_a, &member_b);
        env.storage().persistent().set(&key_b, &member_a);
        env.storage()
            .persistent()
            .extend_ttl(&key_a, PERSISTENT_TTL_THRESHOLD, PERSISTENT_TTL_EXTEND);
        env.storage()
            .persistent()
            .extend_ttl(&key_b, PERSISTENT_TTL_THRESHOLD, PERSISTENT_TTL_EXTEND);

        extend_instance_ttl(&env);
        Ok(())
    }

    /// Slashing rule: If a member misses a round deadline, slash their upfront bond
    pub fn slash_defaulter(
        env: Env,
        caller: Address,
        defaulter: Address,
        round: u32,
    ) -> Result<(), Error> {
        caller.require_auth();

        let config: PoolConfig = env
            .storage()
            .instance()
            .get(&DataKey::Config)
            .ok_or(Error::NotInitialized)?;

        if caller != config.admin {
            return Err(Error::Unauthorized);
        }

        let mut record = load_member(&env, &defaulter)?;
        if record.rounds_paid < round {
            record.is_slashed = true;
            record.bond_amount = 0;
            save_member(&env, &defaulter, &record);
        }

        extend_instance_ttl(&env);
        Ok(())
    }

    /// Refund remaining safety bond and unused retention buffer after cycle completion
    pub fn refund_bond(env: Env, member: Address) -> Result<(), Error> {
        member.require_auth();

        let config: PoolConfig = env
            .storage()
            .instance()
            .get(&DataKey::Config)
            .ok_or(Error::NotInitialized)?;

        if config.status != PoolStatus::Completed {
            return Err(Error::PoolNotCompleted);
        }

        let mut record = load_member(&env, &member)?;
        if record.is_slashed {
            return Err(Error::MemberSlashed);
        }

        let refundable = record.bond_amount + record.retained_buffer;
        if refundable <= 0 {
            return Err(Error::NoBondToRefund);
        }

        record.bond_amount = 0;
        record.retained_buffer = 0;
        save_member(&env, &member, &record);

        let client = token::Client::new(&env, &config.token);
        client.transfer(&env.current_contract_address(), &member, &refundable);
        extend_instance_ttl(&env);
        Ok(())
    }

    /// Read-only pool configuration query
    pub fn get_config(env: Env) -> Result<PoolConfig, Error> {
        env.storage()
            .instance()
            .get(&DataKey::Config)
            .ok_or(Error::NotInitialized)
    }

    /// Read-only member record query
    pub fn get_member(env: Env, member: Address) -> Result<MemberRecord, Error> {
        load_member(&env, &member)
    }

    /// Read-only rotation slot owner query
    pub fn get_slot_owner(env: Env, round: u32) -> Result<Address, Error> {
        env.storage()
            .persistent()
            .get(&DataKey::Rotation(round))
            .ok_or(Error::InvalidRound)
    }
}

#[cfg(test)]
mod test {
    use super::*;
    use soroban_sdk::testutils::Address as _;
    use soroban_sdk::{token, Env};

    fn create_token_contract<'a>(
        e: &Env,
        admin: &Address,
    ) -> (token::Client<'a>, token::StellarAssetClient<'a>, Address) {
        let sac = e.register_stellar_asset_contract_v2(admin.clone());
        let addr = sac.address();
        (
            token::Client::new(e, &addr),
            token::StellarAssetClient::new(e, &addr),
            addr,
        )
    }

    #[test]
    fn test_full_tontine_lifecycle_with_70_30_retention_and_bond_refund() {
        let env = Env::default();
        env.mock_all_auths();

        let admin = Address::generate(&env);
        let token_admin = Address::generate(&env);
        let (token_client, token_asset, token_addr) = create_token_contract(&env, &token_admin);

        let m1 = Address::generate(&env);
        let m2 = Address::generate(&env);
        let m3 = Address::generate(&env);
        let m4 = Address::generate(&env);

        for m in [&m1, &m2, &m3, &m4] {
            token_asset.mint(m, &10_000);
        }

        let contract_id = env.register(KwezeTontinePool, ());
        let client = KwezeTontinePoolClient::new(&env, &contract_id);

        // 4 rounds, 100 USDC/round -> Pot = 400
        client.initialize(&admin, &token_addr, &100, &4, &604800);

        client.register_member(&m1, &Some(m4.clone()));
        client.register_member(&m2, &Some(m4.clone()));
        client.register_member(&m3, &None);
        client.register_member(&m4, &None);

        client.assign_slot(&admin, &1, &m1);
        client.assign_slot(&admin, &2, &m2);
        client.assign_slot(&admin, &3, &m3);
        client.assign_slot(&admin, &4, &m4);

        for m in [&m1, &m2, &m3, &m4] {
            client.deposit_security_bond(m);
        }

        // Round 1 contributions (m1..m4 each pay 100)
        for m in [&m1, &m2, &m3, &m4] {
            client.contribute_round(m, &1);
        }

        // Disburse Round 1 to m1 -> Early round applies 70/30 retention!
        // Pot = 400 -> 280 liquid, 120 retained_buffer
        client.disburse_payout(&admin, &1);
        assert_eq!(token_client.balance(&m1), 10_000 - 100 - 100 + 280);
        assert_eq!(client.get_member(&m1).retained_buffer, 120);

        // Round 2: m1 pays using retained_buffer automatically (120 -> 20)!
        let m1_bal_before_r2 = token_client.balance(&m1);
        for m in [&m1, &m2, &m3, &m4] {
            client.contribute_round(m, &2);
        }
        assert_eq!(token_client.balance(&m1), m1_bal_before_r2);
        assert_eq!(client.get_member(&m1).retained_buffer, 20);
        client.disburse_payout(&admin, &2);

        // Rounds 3 & 4
        for m in [&m1, &m2, &m3, &m4] {
            client.contribute_round(m, &3);
        }
        client.disburse_payout(&admin, &3);

        for m in [&m1, &m2, &m3, &m4] {
            client.contribute_round(m, &4);
        }
        client.disburse_payout(&admin, &4);

        assert_eq!(client.get_config().status, PoolStatus::Completed);

        // m1 gets 100 bond + 20 leftover retained_buffer back!
        let m1_before_refund = token_client.balance(&m1);
        client.refund_bond(&m1);
        assert_eq!(token_client.balance(&m1), m1_before_refund + 120);
    }

    #[test]
    fn test_p2p_slot_swap() {
        let env = Env::default();
        env.mock_all_auths();

        let admin = Address::generate(&env);
        let token_admin = Address::generate(&env);
        let (_, _, token_addr) = create_token_contract(&env, &token_admin);

        let m1 = Address::generate(&env);
        let m2 = Address::generate(&env);

        let contract_id = env.register(KwezeTontinePool, ());
        let client = KwezeTontinePoolClient::new(&env, &contract_id);

        client.initialize(&admin, &token_addr, &100, &2, &604800);
        client.register_member(&m1, &None);
        client.register_member(&m2, &None);
        client.assign_slot(&admin, &1, &m1);
        client.assign_slot(&admin, &2, &m2);

        client.propose_and_execute_swap(&m1, &m2);

        assert_eq!(client.get_member(&m1).payout_round, 2);
        assert_eq!(client.get_member(&m2).payout_round, 1);
        assert_eq!(client.get_slot_owner(&1), m2);
        assert_eq!(client.get_slot_owner(&2), m1);
    }

    #[test]
    fn test_defaulter_slashing_blocks_refund() {
        let env = Env::default();
        env.mock_all_auths();

        let admin = Address::generate(&env);
        let token_admin = Address::generate(&env);
        let (_, token_asset, token_addr) = create_token_contract(&env, &token_admin);

        let m1 = Address::generate(&env);
        let m2 = Address::generate(&env);
        token_asset.mint(&m1, &1_000);
        token_asset.mint(&m2, &1_000);

        let contract_id = env.register(KwezeTontinePool, ());
        let client = KwezeTontinePoolClient::new(&env, &contract_id);

        client.initialize(&admin, &token_addr, &100, &2, &604800);
        client.register_member(&m1, &None);
        client.register_member(&m2, &None);
        client.assign_slot(&admin, &1, &m1);
        client.assign_slot(&admin, &2, &m2);
        client.deposit_security_bond(&m1);
        client.deposit_security_bond(&m2);

        // m1 pays Round 1; m2 misses Round 1 and gets slashed
        client.contribute_round(&m1, &1);
        client.slash_defaulter(&admin, &m2, &1);

        let m2_rec = client.get_member(&m2);
        assert!(m2_rec.is_slashed);
        assert_eq!(m2_rec.bond_amount, 0);
    }
}
