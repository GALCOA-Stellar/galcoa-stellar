# GALCOA+ — a Stellar payment that is released only once the delivery is verified

> [!NOTE]
> **Why it exists:** built for **Código Cordillera** (Scale track, Stellar). The idea started earlier at Ideathon NEA TECH 2026 (Hedera track) and was rebuilt on Stellar with Soroban contracts for Cordillera.

Spanish is the main language of this repository: [`README.md`](README.md).

> Two Soroban contracts: a registry that accepts a batch of delivery notes only if two different people approved it, and an escrow that pays only while that batch is still active in the registry.

**The problem.** Between distributors, brands and shops, proof of delivery lives in a paper delivery note, a spreadsheet or a WhatsApp message. When it is lost or illegible, someone pays for what cannot be proven. In the [3 interviews](docs/evidencia/INTERVIEWS-SUMMARY.md) we ran with Argentine distributors, all 3 described delivery claims they could not prove, and two said the cost ended up with the distributor or the brand. Three interviews are not a statistical sample. Also, anchoring data on a blockchain proves it **did not change**, not that it **is correct**.

**The example case.** A brand buys 3 boxes from a distributor and puts the payment in escrow. The driver reports the delivery in plain words ("3 boxes of soap arrived, 3 ordered"). Rules check it and a second person approves it. The batch is registered on Stellar and only then does the escrow release the payment to the distributor. If an error is found later and the batch is revoked, the escrow does not pay and, once the deadline passes, the money goes back to the brand.

![GALCOA+ on Stellar: data verification with a source, before anchoring it on the network](src/app/opengraph-image.png)

**Código Cordillera · Scale track · Soroban (Rust) + Next.js · Stellar Testnet**

## Links
| | |
|---|---|
| **Live demo** | **https://galcoa-stellar.vercel.app/** (Spanish/English) · [load a delivery](https://galcoa-stellar.vercel.app/agentes) · [verify a proof](https://galcoa-stellar.vercel.app/verificar) · [specification](https://galcoa-stellar.vercel.app/spec) |
| `registro-lotes` contract | [`CCNUNX6W7MPIPABZQOWOCBF46G4HDWQT6YW3OPKNT7ZGRA5MZKTRK5JV`](https://stellar.expert/explorer/testnet/contract/CCNUNX6W7MPIPABZQOWOCBF46G4HDWQT6YW3OPKNT7ZGRA5MZKTRK5JV) |
| `escrow-entrega` contract | [`CAQREI2NEMXVINPMJUPEPHBBNLW6HX3B4EJVXZLDSLMSTGRK6OKRUKIJ`](https://stellar.expert/explorer/testnet/contract/CAQREI2NEMXVINPMJUPEPHBBNLW6HX3B4EJVXZLDSLMSTGRK6OKRUKIJ) |
| Service account | [`GCRTRAAGPQJSP444J5QSIBM5MILRUI4XKL36Z4UW7OEE43TAC6X3EI3Y`](https://stellar.expert/explorer/testnet/account/GCRTRAAGPQJSP444J5QSIBM5MILRUI4XKL36Z4UW7OEE43TAC6X3EI3Y) |
| On-chain demo (06/11/2026) | [`registrar` batch 1](https://stellar.expert/explorer/testnet/tx/f33407d7bbed6a8e0ca376b42a474c810c7b6364521c677d53712196f9d0a2d4) · [`depositar`](https://stellar.expert/explorer/testnet/tx/ee7c3789eedad9cca2b33d35558556d6585e1e92a324ac0a1af245ad86d7dc60) · [`liberar`](https://stellar.expert/explorer/testnet/tx/d6e7e119e7d7f1caa37cc9bb485896538779a71fbb956ca1f68ff9811b84590b) · [`revocar`](https://stellar.expert/explorer/testnet/tx/909637bfb1a9cbd92071c6154fd97613257ee3682cfda4d98816644df9a24898) · [`reembolsar`](https://stellar.expert/explorer/testnet/tx/9cc04019d7246830c063fbc0aaa84cc6248303ce58cf55992cf8081b87b1b132) (previous escrow; details in [`EVIDENCIA-8435d44b`](docs/evidencia/EVIDENCIA-8435d44b.md)) |
| Docs | [Product](docs/en/product.md) · [architecture](docs/en/architecture.md) · [why this architecture](docs/en/why-this-architecture.md) · [threat model](docs/en/threat-model.md) · [limitations](docs/en/limitations.md) · [FAQ](docs/en/faq.md) · [roadmap to mainnet (ES)](docs/producto/RUTA-A-MAINNET.md) |

## What it does
1. **Report in plain words.** A person describes the delivery at `/agentes`. A registrar AI agent turns it into data and a verifier agent compares it with the message: **they can only propose or stop**.
2. **Rules in code decide.** The `ALC-…` rules (`src/lib/dominio/rules.ts`) mark each delivery green (anchored), yellow (anchored, flagged as declared) or red (never anchored).
3. **One fingerprint per batch.** Green and yellow entries go into a Merkle tree: only a 32-byte fingerprint reaches Stellar, never documents or personal data.
4. **The payer puts the payment in escrow** with `depositar` on `escrow-entrega`, with a deadline (`vence_ledger`). If the batch is already registered, the deposit is rejected: it would condition nothing.
5. **Two people register the batch** with `registrar(huella, cargador, aprobador)` on `registro-lotes`: it requires the signatures of the service, the loader and the approver, and rejects loader = approver.
6. **The escrow pays** with `liberar`: it calls `existe(huella)` on the registry and transfers to the beneficiary only if the batch is active. Anyone can call it; the money only goes to the beneficiary.
7. **If something is wrong**, `revocar` keeps the batch in history (`obtener` shows who and when) but `existe` returns false: the escrow does not pay and, after the deadline, `reembolsar` returns the deposit to the payer.
8. **Anyone can verify** a proof without an account: on `/verificar`, with the independent package `packages/galcoa-comprobante` plus a public node, or in [Stellar Lab](docs/demo/GUIA-DEMO-LAB.md).

**Results** (Testnet, measured in this repository):
- Run of [`criterios-de-exito.mjs`](docs/evidencia/EVIDENCIA-8435d44b.md): **12 batches** registered, **36 proofs** issued, **5 verifications** with the independent package and **2 complete escrow flows** (payment released; batch revoked and refunded). Average `registrar` fee: 200,509 stroops.
- A 7-document batch in a single transaction with a 32-byte memo: [fee charged 0.00001 XLM](https://stellar.expert/explorer/testnet/tx/0c30765b3228b9cf33b8ee467555dd4c1dd05fdd27ae452aeb8d084589bf8b65).
- The deployed WASM of both contracts **matches** the one built from this repository ([details](docs/evidencia/CODIGO-DESPLEGADO.md)).
- 396 automated app tests pass (1 skipped) and 80.6% of `src/lib` lines are covered ([coverage](docs/evidencia/COBERTURA.md)); native Rust tests for both contracts.

## Why blockchain
| Question | Answer |
|---|---|
| Who distrusts whom? | The brand cannot check what the distributor declares about a delivery, and the distributor has no guarantee of being paid for what it delivered. Neither wants to depend on the other's database. |
| What event triggers something on-chain? | Approval of a batch by two different people triggers `registrar`; that state (`existe`) is what `liberar` checks before paying. A revocation (`revocar`) turns the payment off. |
| What happens if someone lies or does not deliver? | If the data does not add up, the rules mark it red and it is not anchored. If it is found later, the batch is revoked: the escrow does not pay and the payer recovers the deposit after the deadline. It cannot stop someone from lying before registration; it leaves the claim attributed to two accounts, with history. |
| Who pays or gets paid, and how much? | The service account pays the network fees (in the run, ~200,509 stroops per `registrar`; 0.00001 XLM for a memo seal). The payer deposits the agreed amount and the beneficiary receives it on release. Everything uses test assets today; there is no service fee defined yet. |

Without a public network, "this delivery is verified" lives inside one party's system; here it is shared state that another contract can read and use to move money.

## Run
```bash
npm ci
npm run crear-cuenta   # creates a TESTNET account and writes .env.local (not in git)
npm run dev            # http://localhost:4180
npm test               # tests (Vitest)
npm run typecheck      # TypeScript
npm run lint           # Biome
npm run build          # build the site
npm run e2e-2de2       # full Testnet flow without a wallet

# Contracts (Rust)
cargo test --manifest-path contracts/registro-lotes/Cargo.toml
cargo test --manifest-path contracts/escrow-entrega/Cargo.toml
stellar contract build   # from each contract folder
```
Environment variables are in `.env.example`; secrets go in `.env.local` or the hosting panel, never in git. AI agents need `GEMINI_API_KEY` or `GROQ_API_KEY`; without them they are off.

## Real vs simulated
| Piece | Status |
|---|---|
| `registro-lotes` and `escrow-entrega` contracts | **Real on Stellar Testnet**; WASM checked against this code |
| Registration with wallet signatures (Stellar Wallets Kit, SEP-53) | Real on Testnet, tested with throwaway accounts; **not** tested end to end by two people from a phone |
| Money in escrow | **Simulated:** Testnet test assets, no real money |
| AI agents | Real models (Gemini, Groq) when keys are set; automated tests use mocked providers |
| `ALC-…` rules | Real code, but **demonstration rules** (`reglas-demo-0.2`), not a full engine |
| Delivery data | **Made up** for the demo; never from real companies |
| Users and customers | **None** yet; 3 interviews with stated interest |
| Independent verification | Real: `galcoa-comprobante` package plus a public node, or Stellar Lab |

## Structure
```
contracts/   Soroban (Rust): registro-lotes and escrow-entrega
packages/    galcoa-comprobante: independent proof verifier
src/app/     Next.js site (loading, verification, escrow, /spec)
src/lib/     ALC-… rules, Merkle, encoding, agents, SEP-53 signing, Stellar client
tests/       app tests (Vitest)
evals/       rules exam and cases to evaluate the agents
extension/   browser-extension skeleton (localhost only)
scripts/     Testnet accounts, on-chain tests, evidence (see scripts/README.md)
public/      fonts, logos and the public proof specification
docs/        product, architecture, ADRs, evidence (see docs/README.md)
```

## Limitations
- **Testnet prototype:** no real money, no mainnet and no external audit of the contracts.
- It does not prove goods physically exist: it checks coherence, source, who loaded the data and that what was declared did not change.
- The service account is a single key in the current deployment; multi-signature and rotation are tested only with throwaway accounts.
- Contracts have no upgrade path: a fix is a new deployment. Testnet resets (periodically, announced in advance) and these IDs may stop existing.
- Rules are demonstration rules and the AI agents run on third-party providers: do not load real or personal data.
- No real users or proven demand: 3 interviews are stated interest, not validation.

License: [Apache-2.0](LICENSE). Author: Juan Facundo Ayala. Independent project that uses the Stellar network; no endorsement by the Stellar Development Foundation.
