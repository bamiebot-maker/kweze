# Kweze Technical Architecture (Stellar / Soroban)

> Structured in alignment with the `lumenloop/awesome-stellar-community-fund` Technical Architecture & UX Readiness guidelines.

---

## 1. System Overview

Kweze brings Africa's informal rotating savings circles (**Tontines, Esusu, Susu, Chamas**) onto **Stellar & Soroban** while hiding all blockchain complexity behind a zero-jargon, oral-first mobile UI.

```
[ Mobile Market Vendor (Wolof / Pidgin / French) ]
   │  Voice Note / 1-Tap Pay (CFA / NGN / GHS)
   ▼
[ Kweze Mobile-First PWA (React 19 + Web Speech AI) ]
   │  Keyless Ed25519 Signing • Plain Market Vocabulary • Offline Retry Cache
   ├──────────────────────────────────────────────┐
   ▼                                              ▼
[ Stellar Anchors (SEP-24 / SEP-6) ]      [ Soroban Smart Contract (TontinePool.rs) ]
 • Yellow Card (Wave, Orange, OPay)        • Persistent Storage + TTL Extension
 • MoneyGram Access (Cash Counters)        • Upfront Bond Escrow & Automated Slashing
 • Converts Local Fiat ⇄ Stellar USDC      • 70/30 Early-Round Retention Engine
                                           • Dual-Signed P2P Slot Swaps
```

---

## 2. Stellar & Soroban Integration Details

### A. Smart Contract (`contracts/tontine_pool/src/lib.rs`)
- **Storage & State Archival Strategy:**
  - `DataKey::Config` is stored in `instance()` storage for global circle parameters (`admin`, `token`, `contribution_per_round`, `total_rounds`, `current_round`, `status`).
  - Per-member records (`DataKey::Member(Address)`) and round turn mappings (`DataKey::Rotation(u32)`) live in **`persistent()` storage** so pools scale without hitting instance size caps.
  - Every state-mutating function calls `extend_ttl(100_000, 518_400)` on both instance and persistent entries (~30 days per extension) so multi-month savings circles never expire mid-cycle.
- **Key Contract Interfaces:**
  - `initialize(admin, token, contribution_per_round, total_rounds, cadence_seconds)`
  - `register_member(member, guarantor)` — records social co-signer (*Garant*).
  - `deposit_security_bond(member)` — locks 1x round contribution in USDC escrow.
  - `contribute_round(member, round)` — pays via token transfer or automatically deducts from `retained_buffer` if the member won an early round.
  - `disburse_payout(caller, round)` — enforces the **70/30 Retention Rule** for Rounds 1–3 (70% immediate payout, 30% retained on-contract to pre-fund upcoming rounds).
  - `propose_and_execute_swap(member_a, member_b)` — dual-authorized (`require_auth`) turn swap updating both `MemberRecord` and `Rotation(u32)`.
  - `slash_defaulter(caller, defaulter, round)` — marks defaulted accounts and zeroes bond eligibility.
  - `refund_bond(member)` — returns bond + unused retention buffer when `PoolStatus::Completed`.

### B. Stellar Ecosystem Building Blocks & SEPs
- **SEP-24 Interactive Anchors:** Connects with **Yellow Card** (Wave, Orange Money, OPay, MTN MoMo) and **MoneyGram Access** for local fiat-to-USDC on/off-ramps.
- **SEP-30 Social Account Recovery:** Enables 2-of-3 trusted guild elders to help a market trader recover her keyless account if a phone is lost or stolen—eliminating paper seed phrases.
- **Stellar Horizon & Soroban RPC:** Live ledger telemetry (`fetchLiveStellarState`) and sub-cent deterministic fees (`0.00001 XLM`).

---

## 3. End-to-End Data Flow (Weekly Contribution)

1. Market vendor opens the mobile app (in Wolof, Pidgin, French, or Swahili) and taps **Pay Share** (or speaks `"Pay 50,000 CFA"`).
2. Frontend validates minimum input (`>= 1,000 CFA`) and calculates USD-protected equivalent via `getStellarAnchorQuote`.
3. Yellow Card / SEP-24 session triggers a native **Wave / Orange Money / OPay** push prompt on the user's phone.
4. Upon mobile money approval, USDC enters `KwezeTontinePool::contribute_round(member, round)`.
5. Contract verifies bond status, increments `rounds_paid`, extends persistent TTL, and updates the member's green ring on-screen.
6. **Failure handling:** If cellular connectivity drops in the market, the client caches state locally and surfaces an explicit **Retry** banner without losing receipts.

---

## 4. Security Considerations

- **Non-Custodial Escrow:** Neither the Guild President nor platform operators can unilaterally withdraw pooled USDC.
- **Overflow Protection:** Contract compiles with `overflow-checks = true` in `Cargo.toml` release profile.
- **Sybil & Default Prevention:** 3-layer economic defense (1x Upfront Security Bond + Garant Co-Signing + 70/30 Early-Round Retention).
- **Open Source:** MIT-licensed contract and frontend in `github.com/bamiebot-maker/kweze`, verified via `soroban-sdk::testutils` unit tests.
