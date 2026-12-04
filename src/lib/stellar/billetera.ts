// Una sola interfaz para firmar con billeteras de Stellar, por medio del Stellar Wallets Kit (Creit Tech),
// el kit que recomienda la documentación oficial de Stellar.
// Solo se cargan billeteras propias del ecosistema de Stellar: no se usan los módulos de WalletConnect ni de MetaMask.
// Todo se carga recién cuando la persona toca el botón: la página no baja nada de esto si no se usa.

const PASSPHRASE_TESTNET = "Test SDF Network ; September 2015";

type Kit = typeof import("@creit.tech/stellar-wallets-kit").StellarWalletsKit;
let kit: Kit | null = null;

async function iniciarKit(): Promise<Kit> {
  if (kit) return kit;
  const [{ StellarWalletsKit, Networks }, { VarialModule }, { HanaModule }, { xBullModule }, { LobstrModule }, { AlbedoModule }] = await Promise.all([
    import("@creit.tech/stellar-wallets-kit"),
    import("@creit.tech/stellar-wallets-kit/modules/varial"),
    import("@creit.tech/stellar-wallets-kit/modules/hana"),
    import("@creit.tech/stellar-wallets-kit/modules/xbull"),
    import("@creit.tech/stellar-wallets-kit/modules/lobstr"),
    import("@creit.tech/stellar-wallets-kit/modules/albedo"),
  ]);
  // La red se fija a mano: si se omite, algunas billeteras se conectan a la red principal.
  StellarWalletsKit.init({ network: Networks.TESTNET, modules: [new VarialModule(), new HanaModule(), new xBullModule(), new LobstrModule(), new AlbedoModule()] });
  kit = StellarWalletsKit;
  return kit;
}

const mensajeDe = (e: unknown, porDefecto: string) => {
  const m = e && typeof e === "object" && "message" in e ? String((e as { message: unknown }).message) : "";
  return new Error(m ? `${porDefecto} ${m}` : porDefecto);
};

/** Abre el selector de billeteras de Stellar y devuelve la dirección (G…). */
export async function conectarBilletera(): Promise<string> {
  const k = await iniciarKit();
  try { return (await k.authModal()).address; }
  catch (e) { throw mensajeDe(e, "No se conectó la billetera."); }
}

export async function firmarMensaje(mensaje: string, cuenta: string): Promise<string> {
  const k = await iniciarKit();
  try {
    const s = await k.signMessage(mensaje, { address: cuenta, networkPassphrase: PASSPHRASE_TESTNET });
    if (!s.signedMessage) throw new Error("");
    return s.signedMessage;
  } catch (e) { throw mensajeDe(e, "No se firmó el mensaje."); }
}

export async function firmarTransaccion(xdr: string, cuenta: string): Promise<{ xdr: string; firmante: string }> {
  const k = await iniciarKit();
  try {
    const s = await k.signTransaction(xdr, { networkPassphrase: PASSPHRASE_TESTNET, address: cuenta });
    if (!s.signedTxXdr) throw new Error("");
    return { xdr: s.signedTxXdr, firmante: s.signerAddress ?? cuenta };
  } catch (e) { throw mensajeDe(e, "No se firmó (¿lo rechazaste?)."); }
}

/** Firma la autorización del contrato (signAuthEntry). Varial y Hana la admiten; otras billeteras pueden no hacerlo. */
export async function firmarAutorizacion(preimage: string, cuenta: string): Promise<string> {
  const k = await iniciarKit();
  try {
    const s = await k.signAuthEntry(preimage, { networkPassphrase: PASSPHRASE_TESTNET, address: cuenta });
    if (!s.signedAuthEntry) throw new Error("");
    return s.signedAuthEntry;
  } catch (e) { throw mensajeDe(e, "No se firmó la autorización (usá Varial o Hana, que la admiten)."); }
}
