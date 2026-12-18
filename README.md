# Bongtu · 봉투 — send the gift, not your wallet

**BNB Privacy Hackathon · AnomaPay track**

Private gift money (세뱃돈 · 축의금 · red envelopes) on Telegram, powered by **AnomaPay shielded payments on BNB Chain**.

- **Live demo:** https://ssgkgk1-sketch.github.io/bongtu/
- **Telegram bot / Mini App:** https://t.me/bongtu_envelope_bot
- **Works as:** a normal web page and a Telegram Mini App
- **Status:** working end to end on BNB Chain mainnet (see [Proof](#proof-real-mainnet-run))

![Bongtu](og.png)

## The problem

Gift money is one of the most common money transfers in Asia: 세뱃돈 at Lunar New Year, 축의금 at weddings,
hongbao everywhere. Doing it with crypto today has an ugly side effect: **the recipient learns your wallet address,
and with it your entire balance and transaction history.** Your nephew, your coworker, your ex-classmate at the
wedding — all of them can now watch your net worth forever.

Nobody hands over a bank statement with a cash envelope. Crypto gifting shouldn't either.

## The solution

Bongtu seals an AnomaPay payment link inside a beautifully designed envelope.

1. **Sender** creates a payment link in AnomaPay (USDT on BNB Chain). The funds move into AnomaPay's shielded pool.
2. **Sender** pastes the link into Bongtu, picks an envelope (Lunar New Year · Wedding · Gift), writes a message,
   and sends it on Telegram (or by link / QR).
3. **Recipient** taps the envelope, watches it open, reads the message and taps **Receive with AnomaPay** —
   signing up with a passkey if they are new. No wallet, no seed phrase, no address exchange.

## Who can see what

| | Regular crypto transfer | Bongtu (AnomaPay) |
|---|---|---|
| Recipient sees the sender's wallet address | Yes | **No** |
| Sender's balance & history exposed | Yes | **No** |
| Onchain "who paid whom" | Public | **Hidden (shielded pool)** |
| Recipient needs a wallet | Yes | **No (passkey)** |
| Envelope message stored on a server | — | **No (never leaves the link)** |

**Honest limits** (from AnomaPay's trust-model docs, also shown in the app): deposits into the shielded pool and the
pool's total balance are public, and the proving operator briefly sees transfer details while building the proof.
We say this in the UI instead of over-promising.

## Bongtu's own privacy design

- **No backend at all.** The whole envelope (design, amount label, message, AnomaPay link) is encoded in the URL
  fragment `#e=…`. Browsers never send the fragment to the server, so even whoever hosts Bongtu cannot read envelopes.
- No database, no analytics, no cookies, no wallet connection, no keys. Bongtu never touches funds.
- "My envelopes" is kept only in the sender's own browser (`localStorage`) and can be cleared in one tap.

## Safety

- **Anti-phishing:** only real AnomaPay payment links (`https://anomapay.app/claim/<base58>`) can be sealed or opened.
  Look-alike hosts (`evil.anomapay.app`), other paths, query strings and broken envelopes are rejected and show a
  clear "this envelope can't be read" screen.
- All user text is rendered with `textContent` — no HTML injection.
- The sender is warned that an envelope works like cash: anyone holding the link can open it.

## Proof: real mainnet run

On 2026-12-19 we ran the full flow with real funds on BNB Chain mainnet:

| Step | Result |
|---|---|
| Deposit into AnomaPay shielded pool | 1 USDT, gasless (relayer-sent) |
| Payment link created | 0.9 USDT, fee ≈ 0.013 USDT |
| Envelope sealed in Bongtu and opened | ✓ |
| "Receive with AnomaPay" → claim | ✓ `0x303a66f7ed9e9cc01547f5fadaf040e656be6da21c1847c4789942d354488b16` ([BscScan](https://bscscan.com/tx/0x303a66f7ed9e9cc01547f5fadaf040e656be6da21c1847c4789942d354488b16)) |

The claim transaction is sent by AnomaPay's relayer to the AnomaPay contract — the recipient's wallet and the sender's
wallet do not appear in it.

## Why it matters for AnomaPay

- **A familiar, emotional reason to use shielded payments.** Gift money is the one transfer where everyone already
  expects privacy.
- **Viral by design.** Every envelope is a new AnomaPay onboarding — the recipient signs up with a passkey to receive,
  and the "Send your own envelope" button turns them into the next sender.
- **Telegram-native.** One tap to share into a chat, opens as a Mini App.
- **Seasonal timing.** Lunar New Year (Feb 2027) is the biggest gift-money moment of the year.

## Roadmap

- **Stage A (now):** envelope UI, sharing, onboarding and privacy explainer around AnomaPay payment links.
- **Stage B (with AnomaPay SDK access):** create the shielded transfer inside the mini-app with
  `@anomaorg/anoma-app-sdk` — one flow from "amount" to "sealed envelope", with fee preview and envelope status
  (opened / received).
- **Stage C:** group envelopes (one link, N recipients — 단톡방 세뱃돈), scheduled envelopes for New Year's morning,
  and a Telegram bot that delivers them.

## Run locally

Static files only:

```
python -m http.server 5500
```

Open `http://localhost:5500/`.

## Files

- `index.html` — screens: home, create, sealed, open, my envelopes, broken link
- `app.js` — envelope encode/decode, AnomaPay link check, Telegram WebApp hooks, Korean/English text
- `style.css` — envelope designs (Lunar New Year / Wedding / Gift) and open animation, light & dark, reduced motion

Bongtu is an independent hackathon project and is not affiliated with AnomaPay or Anoma.

MIT License.
