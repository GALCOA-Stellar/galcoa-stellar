# Documentación de GALCOA+ en Stellar

Si dos documentos se contradicen, gana la **fuente de verdad**: [`producto/FUENTE-DE-VERDAD.md`](producto/FUENTE-DE-VERDAD.md).

| Carpeta | Qué hay |
|---|---|
| [`producto/`](producto/) | [Fuente de verdad](producto/FUENTE-DE-VERDAD.md), [MVP](producto/MVP.md), [requisitos (SRS)](producto/SRS.md), [requisitos de dato](producto/REQUISITOS-DE-DATO.md) y [ruta a la red principal](producto/RUTA-A-MAINNET.md) |
| [`arquitectura/`](arquitectura/) | [Arquitectura](arquitectura/ARQUITECTURA.md), [despliegue canónico](arquitectura/DESPLIEGUE.md), [especificación del comprobante v2](arquitectura/ESPECIFICACION-COMPROBANTE-V2.md), [modelo de amenazas](arquitectura/AMENAZAS.md), [glosario](arquitectura/GLOSARIO.md) y [requisitos antes de mainnet](arquitectura/REQUISITOS-MAINNET.md) |
| [`adr/`](adr/) | Decisiones de diseño numeradas y su porqué ([índice](adr/README.md)) |
| [`evidencia/`](evidencia/) | Pruebas medidas en Testnet: [tabla de evidencia](evidencia/TABLA-EVIDENCIA.md), informes con transacciones, [cobertura](evidencia/COBERTURA.md), [código desplegado](evidencia/CODIGO-DESPLEGADO.md) y [resumen de entrevistas](evidencia/ENTREVISTAS-RESUMEN.md) ([índice](evidencia/README.md)) |
| [`demo/`](demo/) | [Cómo comprobar el estado en Stellar Lab](demo/GUIA-DEMO-LAB.md), sin depender de la web |
| [`en/`](en/) | En inglés: [producto](en/product.md), [arquitectura](en/architecture.md), [por qué esta arquitectura](en/why-this-architecture.md), [modelo de amenazas](en/threat-model.md), [límites](en/limitations.md) y [FAQ](en/faq.md) |
| [`vectores/`](vectores/) | Vectores de prueba del comprobante v2 |

## Convenciones
- Documentos en español, nombres en MAYÚSCULAS con guiones. Decisiones nuevas: un ADR numerado en `adr/`.
- No se nombran empresas ni personas entrevistadas. Nunca "cumple" ni "está validado": el sistema se diseña para poder validarse.
- Todo es testnet y activos de prueba.
- Comprobar enlaces: `node scripts/revisar-enlaces.mjs`.
