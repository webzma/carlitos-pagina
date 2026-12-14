import { CopyButton } from "./CopyButton";
import { CUENTAS, SITE, TASA_BCV } from "@/data/config";

export function Accounts({ subtitle = "Toca “Copiar” para copiar cada dato en tu app del banco." }: { subtitle?: string }) {
  return (
    <section className="section" id="cuentas">
      <div className="container">
        <h2 className="section-title">
          CUENTAS <span>DE PAGO</span>
        </h2>
        <p className="section-sub">{subtitle}</p>
        <div className="accounts">
          {CUENTAS.map((c) => (
            <div className="account" key={c.nombre}>
              <div className="account-head">
                <div
                  className={`account-logo${c.logo ? " with-logo" : ""}`}
                  style={{ background: c.color }}
                >
                  {c.logo ? <img src={c.logo} alt={c.nombre} /> : c.sigla}
                </div>
                <div>
                  <h4>{c.nombre}</h4>
                  <small>{c.sub}</small>
                </div>
              </div>
              {c.datos.map(([k, v]) => (
                <div className="account-row" key={k}>
                  <span>{k}</span>
                  <div>
                    {v} <CopyButton texto={v} />
                  </div>
                </div>
              ))}
            </div>
          ))}
        </div>
        <p className="rate-note">
          Tasa BCV de referencia: 1 {SITE.moneda} ={" "}
          <b>
            {TASA_BCV.toLocaleString("es-VE", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {SITE.monedaBs}
          </b>
          . Los montos en bolívares se calculan con la tasa oficial del día.
        </p>
      </div>
    </section>
  );
}
