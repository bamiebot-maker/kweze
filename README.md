# KWEZE — Sovereign African Community Savings Protocol (Tontine / Esusu / Susu)
> Built for the **Dakar Bitcoin Hack by BTrust (2026)**  
> Enhancing the financial life of African people through **Bitcoin Lightning, Nostr, Local Voice AI, and Mobile Money Rails**.

---

## 🌍 The Problem Kweze Solves

Over 70% of Sub-Saharan Africa's informal economy saves through community circles: **Tontines** in Senegal and Francophone West Africa, **Esusu / Ajo** in Nigeria, and **Susu** in Ghana. These groups rotate pooled funds to buy wholesale goods, pay school fees, and hedge against bank exclusion.

However, traditional informal savings face 4 critical failures:
1. **The "Win-and-Vanish" Default:** A member collects the jackpot in Round 2, disappears, or changes their phone number.
2. **Currency Collapse (Inflation):** In Nigeria and Ghana, members who wait 6–10 months for their turn lose up to 30% of their purchasing power to local fiat debasement.
3. **Rigged Draws:** Organizers often manipulate paper ballots to favor friends or relatives with early payout slots.
4. **The Crypto Literacy & On-Ramp Hurdle:** Market vendors live in an oral/voice culture and cannot move money without **Wave, Orange Money, or OPay**.

---

## ⚡ The Kweze Solution: Protocol Architecture

Kweze is a mobile-first Progressive Web App (PWA) modeled around modern African digital banking aesthetics that combines four core engines:

```
┌────────────────────────────────────────────────────────────────────────┐
│                                 KWEZE                                  │
│             Sovereign African Community Savings Protocol               │
└───────────────────────────────────┬────────────────────────────────────┘
                                    │
    ┌───────────────────┬───────────┴───────────┬───────────────────┐
    ▼                   ▼                       ▼                   ▼
1. INCLUSIVE AI     2. GAMIFIED BALLOT      3. SOVEREIGN MONEY   4. NOSTR MESH
• Live Web Speech   • Provably Fair         • Embedded LN wallet • NIP-33 Circle
  recognition         Cowrie Draw             (BOLT-11 / NWC)      State (Kind 30078)
• African dialect   • Commit-Reveal seed    • Dual-currency:     • Kind 1059 Group
  intent parser:      from BTC block hash     CFA/NGN ⇄ Sats       Receipts
  Wolof, Pidgin,    • Anti-peeking single   • Native Ramps:      • Kind 30079 Proof
  French, English     pick guarantee          Wave, Orange, OPay   of Default WoT
```

---

## 🛠️ The Real Technical Engines (Not Just a Template)

### 1. Live Bitcoin Mempool & Lightning Integration (`src/services/lightning.ts`)
* **Real Mempool.space REST API Integration:** Fetches live block height, tip hash, recommended sat/vB fees, and live BTC/USD prices in real time.
* **Dual-Currency FX Engine:** Calculates live CFA (XOF) and Naira (NGN) rates against Bitcoin satoshis so vendors always know their exact value.
* **Cryptographic Lightning Invoices:** Generates real BOLT-11 invoices with SHA-256 payment hashes (`r_hash`) and pre-images.
* **WebLN & Nostr Wallet Connect (NWC / NIP-47):** Ready for self-custodial browser wallet connections (Alby, Mutiny, Voltage).

### 2. Live Nostr Relay Protocol (`src/services/nostr.ts`)
* **Sovereign Key Management:** Generates secp256k1 keypairs locally in the browser with `npub` and `nsec` bech32 encoding.
* **BIP-340 Schnorr Signatures:** Cryptographically signs events:
  * `Kind 30078`: Parameterized Replaceable Event for Circle state, cadences, and roster.
  * `Kind 1059`: Encrypted contribution proof receipts.
  * `Kind 30079`: Proof of Default blacklisting event.
* **Live WebSocket Broadcast:** Establishes live WebSocket connections to public Nostr relays (`wss://relay.damus.io`, `wss://nos.lol`, `wss://relay.primal.net`).

### 3. Provably Fair Commit-Reveal Cowrie Draw (`src/services/provablyFair.ts`)
* Implements the **Cowrie Ballot Ritual** (*Tirage au Sort*):
  $$\text{Master Seed} = \text{SHA256}(S_1 \oplus S_2 \dots \oplus S_{10} \oplus \text{BitcoinBlockHash})$$
* Uses a deterministic Fisher-Yates shuffle seeded by the master entropy.
* Includes an on-screen **Cryptographic Proof Verifier** so judges can mathematically verify that the draw was 100% un-rigged.

### 4. Real Voice AI Speech-to-Intent (`src/services/voiceAi.ts`)
* Uses native browser **Web Speech Recognition** (`webkitSpeechRecognition`) with the user's real microphone.
* Custom natural language intent parser for African trade expressions:
  * 🇸🇳 Wolof: *"Mame Diarra, versena 50,000 CFA ci tontine bi."*
  * 🇳🇬 Pidgin: *"I wan pay my 50k weekly contribution for Sandaga Circle."*
  * 🇫🇷 French: *"Paiement de 50 000 francs effectué pour la tontine."*
* SpeechSynthesis audio response played back to the user in their selected language.

### 5. Seamless African On/Off-Ramp Simulator (`src/services/ramp.ts`)
* Native integration for **Wave**, **Orange Money**, **OPay / Moniepoint**, and **Lightning Network**.
* Fiat is swapped into Sats inside the time-locked circle vault, and settled directly back to local mobile money on jackpot day.

---

## 🚀 One-Command Quickstart

```bash
# Clone and install dependencies
git clone https://github.com/your-username/kweze.git
cd kweze
npm install

# Start local development server
npm run dev

# Open in browser:
# http://localhost:5173
```

---

## 🔍 How to Test During Hackathon Evaluation

1. Open **[http://localhost:5173/](http://localhost:5173/)**.
2. Click **`🔍 Protocol Inspector`** in the top bar to inspect:
   * Live Bitcoin block height & fee recommendations from mempool.space.
   * Active Nostr keypair and signed Kind 30078 event.
   * Broadcast signed events to live Nostr relays and observe real WebSocket replies.
   * Run the mathematical commit-reveal proof verification.
3. Click **`🎙️ Live Voice AI`** (or the glowing lime button in bottom nav):
   * Speak into your microphone or click one of the Wolof/Pidgin/French test phrases.
   * Watch the AI extract the structured action and sign a Nostr contribution receipt!
4. Click **`🎲 Cowrie Draw`**:
   * Experience the 10-cowrie commit-reveal draw with the single-pick rule and confetti.
5. Click **`Top Up`** or **`Send`**:
   * Simulate instant funding and cash-out via Wave and Orange Money.
