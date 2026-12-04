// Portada pública de GALCOA+ en Stellar. Texto fijo, sin datos personales ni scripts propios.
// Estructura: héroe con una sola acción principal, cómo funciona, verificación por terceros, estado en vivo y límites.
import { leerIdioma } from "@/lib/i18n/idioma";
import { TEXTOS } from "@/lib/i18n/textos";
import { leerEstadoVivo } from "@/lib/stellar/estado-vivo";
import { REGISTRO_ID as REGISTRO, LOTE_EJEMPLO, EXPLORADOR_CONTRATO as EXPLORADOR } from "@/lib/config/contratos";
import { LogoGalcoa, LogoStellar } from "@/app/logos";

const corta = (g?: string) => (g ? `${g.slice(0, 6)}…${g.slice(-4)}` : "—");
const REPO = "https://github.com/GALCOA-Stellar/galcoa-stellar";
const TX_REGISTRO = "https://stellar.expert/explorer/testnet/tx/f33407d7bbed6a8e0ca376b42a474c810c7b6364521c677d53712196f9d0a2d4";

export default async function Portada() {
  const vivo = await leerEstadoVivo();
  const T = TEXTOS[await leerIdioma()].portada;
  const estadoLote = vivo?.lote
    ? vivo.lote.estado === "vigente" ? T.estadoVigente : vivo.lote.estado === "revocado" ? T.estadoRevocado : vivo.lote.estado === "archivado" ? T.estadoArchivado : T.estadoNoFigura
    : T.estadoNoConsulta;

  return (
    <main className="portada">
      <section className="heroe">
        <div className="portada-marcas"><LogoGalcoa /><span className="sello-red"><LogoStellar /> Stellar</span></div>
        <p className="etiqueta">{T.etiqueta}</p>
        <h1>{T.h1}</h1>
        <p className="sub">{T.sub}</p>
        <p className="para">{T.para}</p>
        <div className="acciones">
          <a className="boton" href="/demo">{T.cta}</a>
          <a className="enlace-accion" href="/verificar">{T.enlaces[0]} →</a>
          <a className="enlace-accion" href={`/lote/${LOTE_EJEMPLO}`}>{T.enlaces[1]} →</a>
        </div>
      </section>

      <section className="bloque">
        <h2>{T.h2Como}</h2>
        <ol className="pasos-portada">
          {T.pasos.map(([titulo, texto]) => <li key={titulo}><b>{titulo}</b><span>{texto}</span></li>)}
        </ol>
        <p className="aviso">{T.avisoPasos}</p>
      </section>

      <section className="bloque">
        <h2>{T.h2Tercero}</h2>
        <p>{T.pTercero}</p>
        <ol className="pasos-portada pasos-tres">
          {T.pasosVerificar.map(([titulo, texto]) => <li key={titulo}><b>{titulo}</b><span>{texto}</span></li>)}
        </ol>
        <p className="enlaces-fila">
          <a href="/verificar">{T.btnTercero[0]}</a> · <a href={EXPLORADOR + REGISTRO}>{T.btnTercero[1]}</a> · <a href="/spec#eventos">{T.btnTercero[2]}</a> · <a href="/custodia">{T.btnTercero[3]}</a>
        </p>
      </section>

      <section className="bloque" aria-labelledby="titulo-vivo">
        <h2 id="titulo-vivo">{T.h2Vivo}</h2>
        <p className="aviso">{T.avisoVivo}</p>
        {vivo ? (
          <div className="estado-red">
            <dl>
              <dt>{T.red}</dt><dd>Stellar Testnet · ledger {vivo.ledger}</dd>
              <dt>{T.loteEjemplo}</dt><dd><code>{LOTE_EJEMPLO}</code></dd>
              <dt>{T.estado}</dt><dd>{estadoLote}</dd>
              <dt>{T.quien}</dt><dd>{vivo.lote?.cargador ? `${corta(vivo.lote.cargador)} / ${corta(vivo.lote.aprobador)} (${T.cuentasDistintas})` : "—"}</dd>
              <dt>{T.custodia}</dt><dd>{vivo.escrowApuntaAlRegistro === null ? T.sinDato : vivo.escrowApuntaAlRegistro ? T.custodiaApunta : T.custodiaNoApunta}{vivo.escrowPausado === null ? "" : vivo.escrowPausado ? T.depPausados : T.depHabilitados}</dd>
              <dt>{T.verAfuera}</dt><dd><a href={EXPLORADOR + REGISTRO}>{T.contratoExplorador}</a> · <a href={TX_REGISTRO}>{T.txRegistro}</a></dd>
            </dl>
          </div>
        ) : (
          <p className="aviso">{T.noRed} <a href={EXPLORADOR + REGISTRO}>{T.contratoExplorador}</a></p>
        )}
      </section>

      <section className="bloque">
        <details className="limites">
          <summary><h2>{T.h2Limites}</h2></summary>
          <ul className="puntos">
            {T.limites.map((l) => <li key={l}>{l}</li>)}
          </ul>
        </details>
      </section>

      <p className="aviso pie">
        <a href="/privacidad">{T.privacidad}</a> · <a href="/terminos">{T.terminos}</a> · <a href={REPO} target="_blank" rel="noreferrer">GitHub</a> · {T.pie}
      </p>
    </main>
  );
}
