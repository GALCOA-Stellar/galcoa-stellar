import type { Idioma } from "./idioma-compartido";

/** Textos de la interfaz que existen en español e inglés (menú, portada y página para desarrolladores). */
export type Textos = {
  nav: { inicio: string; remito: string; palabras: string; prueba: string; verificar: string; guia: string; menu: string; saltar: string };
  siguiente: Record<string, string>;
  tema: { claro: string; oscuro: string };
  idioma: { etiqueta: string };
  portada: {
    etiqueta: string; h1: string; sub: string; para: string; cta: string; enlaces: [string, string];
    h2Como: string; pasos: [string, string][]; avisoPasos: string;
    h2Tercero: string; pTercero: string; pasosVerificar: [string, string][]; btnTercero: [string, string, string, string];
    h2Vivo: string; avisoVivo: string; red: string; loteEjemplo: string; verAfuera: string; contratoExplorador: string; txRegistro: string;
    estado: string; estadoVigente: string; estadoRevocado: string; estadoArchivado: string; estadoNoFigura: string; estadoNoConsulta: string;
    quien: string; cuentasDistintas: string; custodia: string; custodiaApunta: string; custodiaNoApunta: string; depPausados: string; depHabilitados: string; sinDato: string; noRed: string;
    h2Limites: string; limites: string[];
    pie: string; privacidad: string; terminos: string;
  };
  dev: {
    titulo: string; h1: string; lema: string; etiqueta: string;
    h2Da: string; da: string[]; h2Prueba: string; prueba: string[]; h2Estado: string; estado: string; inicio: string;
  };
};

const es: Textos = {
  nav: { inicio: "Inicio", remito: "Confirmar un remito", palabras: "Cargar con palabras", prueba: "Dejar la prueba", verificar: "Verificar", guia: "Guía", menu: "Menú principal", saltar: "Saltar al contenido" },
  siguiente: {
    "/agentes": "Siguiente: dejar la prueba en Stellar",
    "/demo": "Siguiente: verificar el comprobante",
    "/verificar": "Siguiente: ver cómo se usa para un pago de prueba",
    "/custodia": "Siguiente: la guía para verificarlo vos mismo",
  },
  tema: { claro: "Tema claro", oscuro: "Tema oscuro" },
  idioma: { etiqueta: "Idioma" },
  portada: {
    etiqueta: "Prototipo en Stellar Testnet · sin dinero real",
    h1: "Un pago que se libera solo cuando la entrega está verificada.",
    sub: "GALCOA+ son dos contratos en Stellar. El registro acepta un lote de remitos solo si lo aprobaron dos personas distintas, cada una con su billetera. La custodia libera el pago únicamente si ese lote sigue vigente en el registro. Antes, reglas fijas revisan los datos: la IA propone, nunca decide.",
    para: "Pensado para marcas y distribuidoras que hoy no pueden probar qué entregaron, y para quienes construyen en Stellar y necesitan que un dato esté controlado antes de mover dinero.",
    cta: "Ver la demo",
    enlaces: ["Verificar un comprobante", "Ver un lote ya verificado"],
    h2Como: "Cómo funciona",
    pasos: [
      ["1. Se revisan los datos", "Reglas fijas marcan cada remito en verde, amarillo o rojo. Lo rojo nunca llega a la red. Dos agentes de IA ayudan a cargar, pero solo pueden proponer o frenar."],
      ["2. Dos personas lo aprueban", "Quien carga y quien aprueba firman desde sus propias billeteras de Stellar. El contrato rechaza el lote si falta una de las dos firmas."],
      ["3. Queda la prueba en Stellar", "A la red va solo una huella digital de 32 bytes por lote: nunca documentos ni datos personales. La comisión la paga el servicio."],
      ["4. El pago depende de esa prueba", "La custodia consulta el registro: con el lote vigente libera el pago de prueba; si se revocó, el dinero vuelve a quien pagó al vencer el plazo."],
    ],
    avisoPasos: "La huella prueba que los datos no cambiaron desde que se aprobaron. No prueba que la mercadería exista: por eso cuentan las reglas y las dos firmas.",
    h2Tercero: "Verificalo sin confiar en nosotros",
    pTercero: "Cualquiera puede comprobar un comprobante con el verificador público y un nodo de Stellar, sin pasar por los servidores de GALCOA+.",
    pasosVerificar: [["Descargá el comprobante", "Un archivo con el contenido y su huella digital."], ["Corré el verificador", "Si cambia un solo dato, la huella deja de coincidir."], ["Consultá la red", "Si el lote sigue vigente y qué cuentas lo aprobaron."]],
    btnTercero: ["Probar la verificación", "Ver el contrato en el explorador", "Ver la guía y los eventos", "Ver la custodia de prueba"],
    h2Vivo: "Estado en vivo, leído de la red",
    avisoVivo: "Se lee de Stellar Testnet cada vez que abrís la página.",
    red: "Red", loteEjemplo: "Lote de ejemplo", verAfuera: "Verificarlo afuera", contratoExplorador: "contrato en el explorador", txRegistro: "transacción del registro",
    estado: "Estado", estadoVigente: "✔ vigente en el registro", estadoRevocado: "revocado", estadoArchivado: "archivado: hay que restaurarlo", estadoNoFigura: "no figura (la red de prueba pudo reiniciarse)", estadoNoConsulta: "no se pudo consultar ahora",
    quien: "Quién cargó / quién aprobó", cuentasDistintas: "cuentas distintas", custodia: "Custodia de prueba", custodiaApunta: "consulta este registro antes de pagar", custodiaNoApunta: "no apunta a este registro", depPausados: " · depósitos pausados", depHabilitados: " · depósitos habilitados", sinDato: "sin dato",
    noRed: "No pudimos consultar la red en este momento. Podés ver los contratos directamente en el explorador.",
    h2Limites: "Estado actual y límites",
    limites: [
      "Prototipo en Stellar Testnet: pagos de prueba, sin red principal, sin dinero real y sin auditoría externa de los contratos.",
      "Todavía no hay clientes ni pilotos: hicimos tres entrevistas con interés declarado, no una validación de mercado.",
      "Las reglas son de demostración y no reemplazan una auditoría ni dicen que algo “cumple” una norma.",
      "Firmar y registrar un lote requiere una billetera de Stellar en la computadora; desde el celular podés probar los agentes y verificar comprobantes.",
    ],
    pie: "Proyecto independiente que usa la red Stellar; no cuenta con respaldo oficial de la Stellar Development Foundation.", privacidad: "Privacidad", terminos: "Términos",
  },
  dev: {
    titulo: "Para desarrolladores · GALCOA+ en Stellar",
    h1: "Verificación de datos para quienes construyen en Stellar",
    lema: "Antes de que un dato llegue a la red, que pase por reglas en código y por agentes que solo pueden frenar.",
    etiqueta: "Testnet · prototipo",
    h2Da: "Qué te da",
    da: [
      "Reglas con identificador (ALC-…) que deciden verde, amarillo o rojo. Lo rojo no se ancla nunca.",
      "Agentes con harness: instrucciones en Markdown portable; solo proponen o frenan, nunca aprueban.",
      "Defensa contra órdenes escondidas en el texto, más un chequeo cruzado en código de cada cantidad que propone el modelo.",
      "Evaluación de los agentes con casos de respuesta conocida y etiquetas congeladas.",
      "Comprobantes que cualquiera verifica sin confiar en nosotros: paquete galcoa-comprobante (sin dependencias, MIT) y guía pública.",
      "A Stellar va solo una huella de 32 bytes por lote, nunca datos personales.",
    ],
    h2Prueba: "Probalo en 10 minutos",
    prueba: [
      "Cargá una entrega con tus palabras y mirá qué proponen los agentes y qué deciden las reglas.",
      "Revisá una foto o un audio con los peritos de IA.",
      "Dejá la prueba en Stellar Testnet y verificala.",
      "Mirá el código y la guía de integración en el repositorio (docs/desarrolladores/GUIA-10-MINUTOS.md).",
    ],
    h2Estado: "Estado real",
    estado: "Prototipo en Stellar Testnet, con reglas de demostración, sin auditoría externa y sin dinero real. El paquete todavía no está publicado en npm. Pensamos esta capa para desarrolladores y builders de Stellar, y para quien suba datos a la red: es una hipótesis que estamos evaluando, todavía no validada. El primer caso de uso con el que se probó todo es el de las entregas entre empresas. Proyecto independiente, sin respaldo de la Stellar Development Foundation.",
    inicio: "Inicio",
  },
};

const en: Textos = {
  nav: { inicio: "Home", remito: "Confirm a delivery note", palabras: "Enter in plain words", prueba: "Anchor the proof", verificar: "Verify", guia: "Guide", menu: "Main menu", saltar: "Skip to content" },
  siguiente: {
    "/agentes": "Next: anchor the proof on Stellar",
    "/demo": "Next: verify the receipt",
    "/verificar": "Next: see how it is used for a test payment",
    "/custodia": "Next: the guide to verify it yourself",
  },
  tema: { claro: "Light theme", oscuro: "Dark theme" },
  idioma: { etiqueta: "Language" },
  portada: {
    etiqueta: "Prototype on Stellar Testnet · no real money",
    h1: "A payment that is released only once the delivery is verified.",
    sub: "GALCOA+ is two contracts on Stellar. The registry accepts a batch of delivery notes only if two different people approved it, each with their own wallet. The escrow releases the payment only if that batch is still active in the registry. Before that, fixed rules check the data: AI proposes, it never decides.",
    para: "Built for brands and distributors that today cannot prove what they delivered, and for builders on Stellar who need data to be checked before money moves.",
    cta: "See the demo",
    enlaces: ["Verify a receipt", "See an already verified batch"],
    h2Como: "How it works",
    pasos: [
      ["1. The data is checked", "Fixed rules mark each delivery note green, yellow or red. Red never reaches the network. Two AI agents help with data entry, but they can only propose or stop."],
      ["2. Two people approve it", "The loader and the approver sign from their own Stellar wallets. The contract rejects the batch if either signature is missing."],
      ["3. The proof stays on Stellar", "Only a 32-byte fingerprint per batch goes to the network: never documents or personal data. The service pays the fee."],
      ["4. The payment depends on that proof", "The escrow reads the registry: with the batch active it releases the test payment; if it was revoked, the money returns to the payer when the deadline passes."],
    ],
    avisoPasos: "The fingerprint proves the data has not changed since it was approved. It does not prove the goods exist: that is why the rules and the two signatures matter.",
    h2Tercero: "Verify it without trusting us",
    pTercero: "Anyone can check a receipt with the public verifier and a Stellar node, without going through GALCOA+ servers.",
    pasosVerificar: [["Download the receipt", "A file with the content and its fingerprint."], ["Run the verifier", "If a single piece of data changes, the fingerprint stops matching."], ["Query the network", "Whether the batch is still active and which accounts approved it."]],
    btnTercero: ["Try verification", "View the contract in the explorer", "See the guide and events", "View the test escrow"],
    h2Vivo: "Live status, read from the network",
    avisoVivo: "Read from Stellar Testnet every time you open the page.",
    red: "Network", loteEjemplo: "Sample batch", verAfuera: "Verify it outside", contratoExplorador: "contract in the explorer", txRegistro: "registration transaction",
    estado: "Status", estadoVigente: "✔ active in the registry", estadoRevocado: "revoked", estadoArchivado: "archived: it must be restored", estadoNoFigura: "not found (the test network may have been reset)", estadoNoConsulta: "could not be queried right now",
    quien: "Who loaded / who approved", cuentasDistintas: "different accounts", custodia: "Test escrow", custodiaApunta: "reads this registry before paying", custodiaNoApunta: "does not point to this registry", depPausados: " · deposits paused", depHabilitados: " · deposits enabled", sinDato: "no data",
    noRed: "We could not query the network right now. You can see the contracts directly in the explorer.",
    h2Limites: "Current status and limits",
    limites: [
      "Prototype on Stellar Testnet: test payments, no mainnet, no real money and no external audit of the contracts.",
      "There are no customers or pilots yet: we held three interviews with stated interest, not a market validation.",
      "The rules are for demonstration; they do not replace an audit and do not claim that anything “complies” with a standard.",
      "Signing and registering a batch requires a Stellar wallet on a computer; from a phone you can try the agents and verify receipts.",
    ],
    pie: "Independent project that uses the Stellar network; it is not officially endorsed by the Stellar Development Foundation.", privacidad: "Privacy", terminos: "Terms",
  },
  dev: {
    titulo: "For developers · GALCOA+ on Stellar",
    h1: "Data verification for people building on Stellar",
    lema: "Before data reaches the network, it goes through rules in code and agents that can only stop it.",
    etiqueta: "Testnet · prototype",
    h2Da: "What you get",
    da: [
      "Rules with an identifier (ALC-…) that decide green, yellow or red. Red is never anchored.",
      "Agents with a harness: instructions in portable Markdown; they only propose or stop, never approve.",
      "Defense against hidden instructions in the text, plus a cross-check in code of every quantity the model proposes.",
      "Evaluation of the agents with known-answer cases and frozen labels.",
      "Receipts that anyone verifies without trusting us: the galcoa-comprobante package (no dependencies, MIT) and a public guide.",
      "Only a 32-byte fingerprint per batch goes to Stellar, never personal data.",
    ],
    h2Prueba: "Try it in 10 minutes",
    prueba: [
      "Enter a delivery in your own words and see what the agents propose and what the rules decide.",
      "Check a photo or an audio recording with the AI experts.",
      "Anchor the proof on Stellar Testnet and verify it.",
      "Read the code and the integration guide in the repository (docs/desarrolladores/GUIA-10-MINUTOS.md).",
    ],
    h2Estado: "Real status",
    estado: "Prototype on Stellar Testnet, with demonstration rules, no external audit and no real money. The package is not published on npm yet. We think of this layer for developers and builders on Stellar, and for anyone who uploads data to the network: this is a hypothesis we are evaluating and have not validated. The first use case we tested everything on is deliveries between companies. Independent project, not endorsed by the Stellar Development Foundation.",
    inicio: "Home",
  },
};

export const TEXTOS: Record<Idioma, Textos> = { es, en };
