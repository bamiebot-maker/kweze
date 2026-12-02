# Kweze: Sovereign African Community Savings Protocol

> **Live App & Demo:** [https://kweze.web.app](https://kweze.web.app)  
> **Sovereign Rotating Savings (Tontines, Esusu, Susu) on Stellar & Soroban**  
> Protecting community wealth against inflation and default with **Soroban smart contracts, Stellar USDC, Yellow Card anchors, and Local Voice AI**.

---

## 🌍 The Problem Kweze Solves

Over 350 million Africans rely on informal rotating savings groups: **Tontines** across Senegal and Francophone West Africa, **Esusu / Ajo** in Nigeria, and **Chamas** in East Africa. These cooperatives rotate pooled funds to buy wholesale inventory, pay school fees, and build generational wealth outside bureaucratic commercial banks.

Traditional informal circles face 4 structural failure modes:
1. **Treasurer Theft & Embezzlement:** Physical cash kept in wooden lockboxes gets stolen, or organizers abscond with the pool.
2. **The "Person C" Default Crisis:** A member takes the Week 2 pot and stops paying for the remaining rounds.
3. **Severe Currency Devaluation:** Saving in local fiat (CFA, Naira, Cedi) over a 6–10 month rotation causes late winners to lose 25%–35% of their purchasing power to inflation.
4. **Rigged Paper Hat Draws:** Organizers secretly manipulate folded paper tickets to give early payout rounds to favored members.

---

## ⭐ The Kweze Solution: Protocol Architecture

Kweze is a mobile-first application designed for African market vendors and merchant guilds, combining four sovereign layers:

```
┌────────────────────────────────────────────────────────────────────────┐
│                                 KWEZE                                  │
│             Sovereign African Community Savings Protocol               │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
    ┌───────────────────┬───────────┴───────────┬───────────────────┐
    ▼                   ▼                       ▼                   ▼
1. ORAL-FIRST AI    2. GAMIFIED BALLOT      3. SOROBAN ESCROW   4. MOBILE ANCHORS
• Web Speech        • Provably Fair         • Non-custodial     • Instant Wave,
  recognition in      Cowrie Draw             WASM smart          Orange Money &
  Wolof, Pidgin,    • Commit-reveal math      contracts           OPay anchors
  French, Swahili     anchored to Stellar   • 70/30 retention   • Physical cash at
• Zero seed phrases   ledger sequence         and auto-slashing   400k+ MoneyGram
  or complex forms  • Verifiable on-chain     security bond       agent counters
```

---

## 🛠️ Core Technical Implementation

### 1. Soroban Rust Smart Contract (`contracts/tontine_pool/src/lib.rs`)
* **Live Deployed Contract ID:** [`CD6CJ5DFFYA6BZ4P4437IUKP3R2EETBQX3GURPLJAVU2GEVFH2ND6GAT`](https://stellar.expert/explorer/testnet/contract/CD6CJ5DFFYA6BZ4P4437IUKP3R2EETBQX3GURPLJAVU2GEVFH2ND6GAT)
* **Instantiation Tx Hash:** `43d06ac0b9779a53d20e094ab0be098b8365e904bcf59184a1e33425fd6ef3a6`
* **WASM Hash:** `b38b07cc9b32bb01289fa405078f6cd141afb94b0fef5dbd927338b93db47e1a`
* **Verified On-Chain Testnet Lifecycle Transactions:**
  * `initialize`: [`320e0cce2e5dc2d482901b00b51b2cb07ab83b88a282846c2351bfc5bf135dd1`](https://stellar.expert/explorer/testnet/tx/320e0cce2e5dc2d482901b00b51b2cb07ab83b88a282846c2351bfc5bf135dd1)
  * `register_member`: [`c6f2d4c05a48a0b824b514ff91743a40a6a959b17e46a46f011287bfb4ed7539`](https://stellar.expert/explorer/testnet/tx/c6f2d4c05a48a0b824b514ff91743a40a6a959b17e46a46f011287bfb4ed7539)
  * `assign_slot`: [`f942b07fdb7ded9148c27c8a06218243fbb07d6936b07bed8d169af6ebbaacfc`](https://stellar.expert/explorer/testnet/tx/f942b07fdb7ded9148c27c8a06218243fbb07d6936b07bed8d169af6ebbaacfc)
  * `deposit_security_bond`: [`fffd7fc055098bcf87ce6dd080a6ffff7fda70e1459b5ae5df067aa9f0cdd89b`](https://stellar.expert/explorer/testnet/tx/fffd7fc055098bcf87ce6dd080a6ffff7fda70e1459b5ae5df067aa9f0cdd89b)
  * `contribute_round`: [`8c1e723c61684b9cbda63f831347c7c3745e8659e9aacc7959eb5404306791c2`](https://stellar.expert/explorer/testnet/tx/8c1e723c61684b9cbda63f831347c7c3745e8659e9aacc7959eb5404306791c2)
* **State Machine & Persistent TTL:** Governs circle lifecycle across Soroban `persistent()` storage with `extend_ttl` archival protection.
* **Non-Custodial Escrow:** Pooled funds are held autonomously on Stellar; no single group elder or admin can drain the treasury.
* **70/30 Liquidity Retention Rule:** Early winners (Rounds 1–3) receive 70% immediate liquidity, while 30% is retained in smart escrow to fund their upcoming weekly contributions.
* **Automated Bond Slashing:** Upfront security bonds (1x contribution) are automatically slashed and redistributed if a member misses a round deadline.

---

## 🎯 60-Second Judge & Reviewer Walkthrough ([https://kweze.web.app](https://kweze.web.app))

1. **Open [https://kweze.web.app](https://kweze.web.app)** on desktop or mobile and click **Get Started** to enter the guided Onboarding.
2. **Oral-First Onboarding:** Pick **Wolof, Pidgin, French, or Kiswahili** to hear voice greetings, enter a phone/4-digit PIN, and enter the Market Safe (zero seed phrases).
3. **Pay Weekly Share (Wave / Voice AI):** Notice Mama Aissatou starts **Pending (🟡)** for Round 3. Tap **Pay with Wave** or press the green **Speak** mic button to test voice payments—her ring immediately turns **Emerald (🟢)**.
4. **Fair Cowrie Shell Draw:** Tap **🐚 Cowrie Draw** to open one shell on the woven raffia mat (strict one-pick enforcement locks your payout week).
5. **Emergency Turn Swap & New Circle:** Tap **Swap Week** to trade payout weeks, or tap **`+`** in the card carousel to create a custom Tontine/Esusu/Susu circle.
6. **Guild President & Protocol Specs:** Open **Profile → Guild Admin** to approve new members, send a live WhatsApp reminder back to the user's phone, trigger Round Payouts (70/30 auto-split), and verify the live Soroban contract!

### 2. Live Stellar Telemetry & Anchor Integration (`src/services/stellar.ts`)
* **Live Horizon RPC Connection:** Fetches current ledger sequence, Protocol 21 telemetry, and deterministic base fees (0.00001 XLM / $0.000001 per transaction).
* **Multi-Currency Anchor Quotes:** Real-time conversion between West African CFA (XOF), Nigerian Naira (NGN), and Stellar USDC via Yellow Card and MoneyGram anchors.
* **Deterministic Finality:** Consensus settlement in 3.5 to 5.0 seconds with zero payment channel routing bottlenecks.

### 3. Multi-Dialect Voice AI (`src/services/voiceAi.ts`)
* **Oral Culture First:** Designed for market stall vendors who prefer voice interaction over complex forms.
* **Supported Languages:** Native speech recognition and audio synthesis in **Wolof, Nigerian Pidgin, French, and Swahili**.
* **Intent-to-Contract Parsing:** Voice commands ("Contribute 50,000 CFA for Week 3") automatically translate into signed Soroban contract calls.

### 4. Provably Fair Cowrie Ballot (`src/services/provablyFair.ts`)
* **The Ritual:** Replaces the opaque paper-hat drawing ritual with cryptographic commit-reveal ballot math.
* **Verifiable Randomness:** Each member's secret salt is combined with the latest Stellar ledger hash using a deterministic Fisher-Yates shuffle.
* **Public Verification:** Any member can independently verify the rotation order via the in-app Protocol Inspector.

---

## 🚀 Quickstart & Local Development

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation

```bash
# Clone the repository
git clone https://github.com/bamiebot-maker/kweze.git
cd kweze

# Install frontend dependencies
npm install

# Start local development server
npm run dev

# Build production bundle
npm run build

# Run Soroban smart contract unit tests
cd contracts/tontine_pool && cargo test
```

See [docs/TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) for full Soroban state storage, TTL archival, security, and data-flow specifications, and [kweze.yaml](kweze.yaml) for Stellar Ecosystem Database metadata.

---

## 📁 Repository Structure

```
kweze/
├── contracts/
│   └── tontine_pool/
│       ├── Cargo.toml                # Soroban contract manifest
│       └── src/lib.rs                # Rust WASM smart contract
├── src/
│   ├── components/
│   │   ├── landing/                  # Responsive public showcase pages
│   │   ├── HomeDashboardView.tsx     # Mobile dashboard with card stacks
│   │   ├── CircleAnalyticsView.tsx   # Pot progress & 10-round bar chart
│   │   ├── CardsVaultView.tsx        # Stellar USDC vault & anchor balances
│   │   ├── VoiceAssistantModal.tsx   # Multi-dialect voice assistant
│   │   ├── CowrieBallotModal.tsx     # Cryptographic fair draw modal
│   │   ├── RampModal.tsx             # Wave/Orange Money/MoneyGram ramps
│   │   └── ProtocolInspectorModal.tsx# Live Stellar Horizon & Soroban viewer
│   ├── services/
│   │   ├── stellar.ts                # Stellar Horizon & Soroban service
│   │   ├── voiceAi.ts                # Web Speech recognition & synthesis
│   │   └── provablyFair.ts           # Cryptographic commit-reveal shuffle
│   ├── types.ts                      # Protocol type definitions
│   └── App.tsx                       # Root view router
├── package.json
└── README.md
```

---

## 📄 License

This project is licensed under the open-source MIT License.
