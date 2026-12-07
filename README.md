# GALCOA+ — un pago en Stellar que se libera solo cuando la entrega está verificada

> [!NOTE]
> **Por qué existe:** proyecto presentado en **Código Cordillera** (track Scale, Stellar). La idea nació antes, en el Ideathon NEA TECH 2026 (track Hedera), y para Cordillera se rehízo en Stellar con contratos Soroban.

[English version](README.en.md)

> Dos contratos Soroban: un registro que acepta un lote de remitos solo si lo aprobaron dos personas distintas, y una custodia que paga únicamente si ese lote sigue vigente en el registro.

**El problema.** Entre distribuidoras, marcas y comercios, la prueba de una entrega vive en un remito de papel, una planilla o un mensaje de WhatsApp. Cuando se pierde o llega ilegible, alguien paga lo que no se puede probar. En las [3 entrevistas](docs/evidencia/ENTREVISTAS-RESUMEN.md) que hicimos con distribuidoras de Argentina, las 3 contaron reclamos de entregas que no pudieron probar, y dos dijeron que el costo lo terminó pagando la distribuidora o la marca. Son 3 entrevistas, no una muestra estadística. Además, anclar un dato en una blockchain prueba que **no cambió**, no que **sea correcto**.

**El caso de ejemplo.** Una marca le compra 3 cajas a una distribuidora y deja el pago en custodia. El repartidor carga la entrega con palabras ("llegaron 3 cajas de jabón, pedidas 3"). Las reglas la revisan y otra persona la aprueba. El lote se registra en Stellar y, recién ahí, la custodia le libera el pago a la distribuidora. Si después se descubre un error y se revoca el lote, la custodia no paga y, al vencer el plazo, el dinero vuelve a la marca.

![GALCOA+ en Stellar: verificación de datos con fuente, antes de anclarlos en la red](src/app/opengraph-image.png)

**Código Cordillera · track Scale · Soroban (Rust) + Next.js · Stellar Testnet**

## Links
| | |
|---|---|
| **Demo en vivo** | **https://galcoa-stellar.vercel.app/** · [cargar una entrega](https://galcoa-stellar.vercel.app/agentes) · [verificar un comprobante](https://galcoa-stellar.vercel.app/verificar) · [especificación](https://galcoa-stellar.vercel.app/spec) |
| Contrato `registro-lotes` | [`CCNUNX6W7MPIPABZQOWOCBF46G4HDWQT6YW3OPKNT7ZGRA5MZKTRK5JV`](https://stellar.expert/explorer/testnet/contract/CCNUNX6W7MPIPABZQOWOCBF46G4HDWQT6YW3OPKNT7ZGRA5MZKTRK5JV) |
| Contrato `escrow-entrega` | [`CAQREI2NEMXVINPMJUPEPHBBNLW6HX3B4EJVXZLDSLMSTGRK6OKRUKIJ`](https://stellar.expert/explorer/testnet/contract/CAQREI2NEMXVINPMJUPEPHBBNLW6HX3B4EJVXZLDSLMSTGRK6OKRUKIJ) |
| Cuenta del servicio | [`GCRTRAAGPQJSP444J5QSIBM5MILRUI4XKL36Z4UW7OEE43TAC6X3EI3Y`](https://stellar.expert/explorer/testnet/account/GCRTRAAGPQJSP444J5QSIBM5MILRUI4XKL36Z4UW7OEE43TAC6X3EI3Y) |
| Demo en la red (06/11/2026) | [`registrar` lote 1](https://stellar.expert/explorer/testnet/tx/f33407d7bbed6a8e0ca376b42a474c810c7b6364521c677d53712196f9d0a2d4) · [`depositar`](https://stellar.expert/explorer/testnet/tx/ee7c3789eedad9cca2b33d35558556d6585e1e92a324ac0a1af245ad86d7dc60) · [`liberar`](https://stellar.expert/explorer/testnet/tx/d6e7e119e7d7f1caa37cc9bb485896538779a71fbb956ca1f68ff9811b84590b) · [`revocar`](https://stellar.expert/explorer/testnet/tx/909637bfb1a9cbd92071c6154fd97613257ee3682cfda4d98816644df9a24898) · [`reembolsar`](https://stellar.expert/explorer/testnet/tx/9cc04019d7246830c063fbc0aaa84cc6248303ce58cf55992cf8081b87b1b132) (custodia anterior; detalle en [`EVIDENCIA-8435d44b`](docs/evidencia/EVIDENCIA-8435d44b.md)) |
| Docs | [Ruta a la red principal](docs/producto/RUTA-A-MAINNET.md) · [arquitectura](docs/arquitectura/ARQUITECTURA.md) · [tabla de evidencia](docs/evidencia/TABLA-EVIDENCIA.md) · [modelo de amenazas](docs/arquitectura/AMENAZAS.md) · [decisiones (ADR)](docs/adr/README.md) · [índice](docs/README.md) |

## Qué hace
1. **Carga con palabras.** Una persona describe la entrega en `/agentes`. Un agente de IA registrador la convierte en datos y un agente verificador la compara con el mensaje: **solo pueden proponer o frenar**.
2. **Reglas en código deciden.** Las reglas `ALC-…` (`src/lib/dominio/rules.ts`) marcan cada entrega en verde (se ancla), amarillo (se ancla marcada como declarada) o rojo (no se ancla nunca).
3. **Una huella por lote.** Lo verde y amarillo se arma en un árbol de Merkle: a Stellar va solo una huella de 32 bytes, nunca documentos ni datos personales.
4. **El pagador deja el pago en custodia** con `depositar` en `escrow-entrega`, con un plazo (`vence_ledger`). Si el lote ya estaba registrado, el depósito se rechaza: no condicionaría nada.
5. **Dos personas registran el lote** con `registrar(huella, cargador, aprobador)` en `registro-lotes`: exige la firma del servicio, de quien cargó y de quien aprobó, y rechaza que sean la misma cuenta.
6. **La custodia paga** con `liberar`: consulta `existe(huella)` en el registro y, solo si el lote está vigente, transfiere al beneficiario. Cualquiera puede llamarla; el dinero solo va al beneficiario.
7. **Si hay un error**, `revocar` deja el lote en el historial (`obtener` muestra quién y cuándo) pero `existe` da falso: la custodia no paga y, vencido el plazo, `reembolsar` devuelve el depósito al pagador.
8. **Cualquiera verifica** el comprobante sin cuenta: con la página `/verificar`, con el paquete independiente `packages/galcoa-comprobante` más un nodo público, o en [Stellar Lab](docs/demo/GUIA-DEMO-LAB.md).

**Resultados** (Testnet, medidos en este repositorio):
- Corrida de [`criterios-de-exito.mjs`](docs/evidencia/EVIDENCIA-8435d44b.md): **12 lotes** registrados, **36 comprobantes** emitidos, **5 verificaciones** con el paquete independiente y **2 flujos de custodia** completos (pago liberado; lote revocado y reembolsado). Comisión promedio de `registrar`: 200.509 stroops.
- Un lote de 7 documentos en una sola transacción con memo de 32 bytes: [comisión cobrada 0,00001 XLM](https://stellar.expert/explorer/testnet/tx/0c30765b3228b9cf33b8ee467555dd4c1dd05fdd27ae452aeb8d084589bf8b65).
- El WASM desplegado de los dos contratos **coincide** con el compilado de este repositorio ([detalle](docs/evidencia/CODIGO-DESPLEGADO.md)).
- 396 pruebas automáticas de la app pasan (1 omitida) y 80,6 % de las líneas de `src/lib` cubiertas ([cobertura](docs/evidencia/COBERTURA.md)); pruebas nativas en Rust de los dos contratos.

## Por qué blockchain
| Pregunta | Respuesta |
|---|---|
| ¿Quién desconfía de quién? | La marca no puede comprobar lo que declara la distribuidora sobre una entrega, y la distribuidora no tiene garantía de cobrar lo que entregó. Ninguno quiere depender de la base de datos del otro. |
| ¿Qué evento dispara algo on-chain? | La aprobación de un lote por dos personas distintas dispara `registrar`; ese estado (`existe`) es lo que `liberar` consulta antes de pagar. Una revocación (`revocar`) apaga el pago. |
| ¿Qué pasa si alguien miente o no cumple? | Si los datos no cierran, las reglas los marcan en rojo y no se anclan. Si se descubre después, se revoca: la custodia no paga y el pagador recupera el depósito al vencer el plazo. No impide que alguien mienta antes de registrar: lo deja atribuido a dos cuentas y con historia. |
| ¿Quién paga o cobra, y cuánto? | La cuenta del servicio paga las comisiones de red (en la corrida, ~200.509 stroops por `registrar`; 0,00001 XLM por un sello en memo). El pagador deposita el monto pactado y el beneficiario lo cobra al liberarse. Hoy todo es con activos de prueba; no hay una tarifa del servicio definida. |

Sin una red pública, la condición "esta entrega está verificada" vive dentro del sistema de una de las partes; acá es un estado compartido que otro contrato puede leer y usar para mover dinero.

## Correr
```bash
npm ci
npm run crear-cuenta   # crea una cuenta de TESTNET y escribe .env.local (no va a git)
npm run dev            # http://localhost:4180
npm test               # pruebas (Vitest)
npm run typecheck      # TypeScript
npm run lint           # Biome
npm run build          # compilar el sitio
npm run e2e-2de2       # flujo completo en testnet sin billetera

# Contratos (Rust)
cargo test --manifest-path contracts/registro-lotes/Cargo.toml
cargo test --manifest-path contracts/escrow-entrega/Cargo.toml
stellar contract build   # desde la carpeta de cada contrato
```
Variables de entorno en `.env.example`; las claves van en `.env.local` o en el panel del hosting, nunca en git. En producción `CUENTAS_AUTORIZADAS` y `DESAFIO_SECRETO` son obligatorias. Los agentes de IA necesitan `GEMINI_API_KEY` o `GROQ_API_KEY`; sin ellas quedan apagados.

## Real vs simulado
| Pieza | Estado |
|---|---|
| Contratos `registro-lotes` y `escrow-entrega` | **Reales en Stellar Testnet**; WASM comprobado contra este código |
| Registro con firmas de billetera (Stellar Wallets Kit, SEP-53) | Real en Testnet, probado con cuentas descartables; **no** probado de punta a punta por dos personas desde un celular |
| Dinero en la custodia | **Simulado:** activos de prueba de Testnet, sin dinero real |
| Agentes de IA | Modelos reales (Gemini, Groq) cuando hay claves; las pruebas automáticas usan proveedores simulados |
| Reglas `ALC-…` | Reales en código, pero **de demostración** (`reglas-demo-0.2`), no un motor completo |
| Datos de entregas | **Inventados** para la demo; nunca de empresas reales |
| Usuarios y clientes | **Ninguno** todavía; 3 entrevistas con interés declarado |
| Verificación independiente | Real: paquete `galcoa-comprobante` más un nodo público, o Stellar Lab |

## Estructura
```
contracts/   Soroban (Rust): registro-lotes y escrow-entrega
packages/    galcoa-comprobante: verificador independiente del comprobante
src/app/     sitio Next.js (carga, verificación, custodia, /spec)
src/lib/     reglas ALC-…, Merkle, codificación, agentes, firma SEP-53, cliente de Stellar
tests/       pruebas de la app (Vitest)
evals/       examen de reglas y casos para evaluar a los agentes
extension/   esqueleto de extensión de navegador (solo localhost)
scripts/     cuentas de testnet, pruebas en la red, evidencia (ver scripts/README.md)
public/      fuentes, logos y especificación pública del comprobante
docs/        producto, arquitectura, ADR, evidencia (ver docs/README.md)
```

## Límites
- **Prototipo en Testnet:** sin dinero real, sin red principal y sin auditoría externa de los contratos.
- No prueba que la mercadería exista: verifica coherencia, fuente, quién cargó y que lo declarado no cambió.
- La cuenta del servicio es una sola clave en el despliegue actual; la multifirma y la rotación están probadas solo con cuentas descartables.
- Los contratos no tienen ruta de actualización: ante un error se despliega uno nuevo. La Testnet se reinicia (cada tanto, con aviso previo) y estos identificadores pueden dejar de existir.
- Las reglas son de demostración y los agentes de IA corren en proveedores externos: no cargar datos reales ni personales.
- Sin usuarios reales ni demanda comprobada: 3 entrevistas son interés declarado, no validación.

Licencia: [Apache-2.0](LICENSE). Autor: Juan Facundo Ayala. Proyecto independiente que usa la red Stellar; no cuenta con respaldo de la Stellar Development Foundation.
