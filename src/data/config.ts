// =====================================================
//  CONFIGURACIÓN DEMO — cambia aquí marca y cuentas
//  (las rifas se administran desde /admin/rifas)
// =====================================================

export interface Premio {
  lugar: string;
  icono: string;
  titulo: string;
  detalle: string;
}

export interface Paquete {
  cant: number;
  desc: number; // 0.1 = 10% de descuento
  tag?: string;
}

export interface Rifa {
  id: string;
  titulo: string;
  icono: string;
  descripcion: string;
  precio: number;
  totalBoletos: number;
  fecha: string;
  loteria: string;
  estado: "activa" | "finalizada";
  ganador?: string;
  estilo?: "" | "alt" | "gray";
  imagen?: string; // tipo MIME de la foto subida desde el admin (los datos están en la tabla)
  premios?: Premio[];
  paquetes?: Paquete[];
}

export interface Cuenta {
  nombre: string;
  sub: string;
  color: string; // fondo del logo (el logo va encima)
  sigla: string; // se muestra solo si la cuenta no tiene logo
  logo?: string; // ruta del icono (en /public)
  nota?: string; // texto extra bajo el monto, en el formulario de compra
  datos: [string, string][];
}

export const SITE = {
  marca: "Gana con Carlito",
  ciudad: "Venezuela",
  whatsapp: "584245983346", // solo números, con código de país
  email: "ctortozalugo@gmail.com",
  instagram: "#",
  tiktok: "#",
  moneda: "$",
  monedaBs: "Bs.",
};

/**
 * Tasa BCV (bolívares por dólar) con la que se muestran los precios en Bs.
 * Actualízala cuando cambie el dólar oficial, o define NEXT_PUBLIC_TASA_BCV
 * antes de compilar para no tocar el código.
 */
export const TASA_BCV: number =
  Number(process.env.NEXT_PUBLIC_TASA_BCV) || 939.32;

/** "Gana con Carlito" → { inicio: "GANA CON", fin: "CARLITO" } para resaltar la última palabra */
export const marcaDestacada = (() => {
  const palabras = SITE.marca.toUpperCase().split(" ");
  const fin = palabras.pop() ?? "";
  return { inicio: palabras.join(" "), fin };
})();

export const PAQUETES_DEFAULT: Paquete[] = [
  { cant: 2, desc: 0 },
  { cant: 5, desc: 0.1, tag: "-10%" },
  { cant: 10, desc: 0.15, tag: "MÁS VENDIDO" },
  { cant: 20, desc: 0.2, tag: "-20%" },
];

// Rifas con las que se llena la base de datos la primera vez; después se editan desde el admin
export const RIFAS_INICIALES: Rifa[] = [
  {
    id: "gran-combo-7",
    titulo: "Gran Combo 7.0",
    icono: "moto",
    descripcion: "Moto 0 km + iPhone 16 + $500 en efectivo",
    precio: 2,
    totalBoletos: 1000,
    fecha: "2026-10-31T21:00:00-04:00",
    loteria: "Lotería del Táchira (Triple A)",
    estado: "activa",
    premios: [
      { lugar: "1er Premio", icono: "moto", titulo: "Moto Bera SBR 0 km", detalle: "Con papeles y casco incluido" },
      { lugar: "2do Premio", icono: "celular", titulo: "iPhone 16 128GB", detalle: "Nuevo, sellado en caja" },
      { lugar: "3er Premio", icono: "efectivo", titulo: "$500 en efectivo", detalle: "Pago móvil, Zelle o Binance" },
    ],
  },
  {
    id: "dolares-express",
    titulo: "Dólares Express",
    icono: "dinero",
    descripcion: "$1.000 directos a tu cuenta",
    precio: 1,
    totalBoletos: 1000,
    fecha: "2026-11-08T21:00:00-04:00",
    loteria: "Lotería de Oriente",
    estado: "activa",
    estilo: "alt",
  },
  {
    id: "gran-combo-6",
    titulo: "Gran Combo 6.0",
    icono: "tv",
    descripcion: 'Smart TV 65" + PS5',
    precio: 2,
    totalBoletos: 1000,
    fecha: "2026-10-10T21:00:00-04:00",
    loteria: "Lotería del Táchira",
    estado: "finalizada",
    ganador: "#457 — María G.",
    estilo: "gray",
  },
  {
    id: "gran-combo-5",
    titulo: "Gran Combo 5.0",
    icono: "carro",
    descripcion: "Chevrolet Aveo 2015",
    precio: 5,
    totalBoletos: 1000,
    fecha: "2026-09-20T21:00:00-04:00",
    loteria: "Lotería del Zulia",
    estado: "finalizada",
    ganador: "#082 — José R.",
    estilo: "gray",
  },
];

// Cambia aquí los datos reales de cada cuenta. El logo es solo el icono de la marca.
export const CUENTAS: Cuenta[] = [
  {
    nombre: "Banco de Venezuela",
    sub: "Pago Móvil · 0102",
    color: "#ffffff",
    sigla: "BDV",
    logo: "/bancos/bdv.png",
    nota: "Si pagas en bolívares, usa la tasa BCV del día.",
    datos: [
      ["Banco", "Banco de Venezuela"],
      ["Cédula", "31050248"],
      ["Teléfono", "04245983346"],
      ["Email", "ctortozalugo@gmail.com"],
    ],
  },
  {
    nombre: "Binance",
    sub: "Binance Pay · USDT",
    color: "#181a20",
    sigla: "BN",
    logo: "/bancos/binance.svg",
    nota: "Envía el equivalente en USDT por Binance Pay y guarda el ID de la operación.",
    datos: [
      ["Binance Pay", "ctortozalugo@gmail.com"],
      ["Moneda", "USDT"],
      ["Red", "BEP20 (BSC)"],
    ],
  },
];

// ---------- Helpers ----------
export const premiosDe = (r: Rifa): Premio[] =>
  r.premios ?? [{ lugar: "Premio único", icono: r.icono, titulo: r.descripcion, detalle: r.loteria }];

/** Paquetes de la rifa; siempre incluye la opción de comprar un solo boleto. */
export function paquetesDe(r: Rifa): Paquete[] {
  const paquetes = r.paquetes ?? PAQUETES_DEFAULT;
  return paquetes.some((p) => p.cant === 1) ? paquetes : [{ cant: 1, desc: 0 }, ...paquetes];
}

export const money = (n: number) =>
  `${SITE.moneda}${Number(n).toLocaleString("es", { maximumFractionDigits: 2 })}`;

/** Precio en bolívares a la tasa BCV configurada: "Bs. 1.878,64" */
export const bs = (n: number) =>
  `${SITE.monedaBs} ${(Number(n) * TASA_BCV).toLocaleString("es-VE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

/** URL pública de la foto subida para una rifa */
export const imagenRifa = (id: string) => `/api/rifas/${encodeURIComponent(id)}/imagen`;

export const fmtDate = (iso: string) =>
  new Date(iso)
    .toLocaleDateString("es", { day: "2-digit", month: "short", year: "numeric", timeZone: "America/Caracas" })
    .toUpperCase();

export const pad = (n: number, len = 3) => String(n).padStart(len, "0");
export const digitosDe = (r: Pick<Rifa, "totalBoletos">) => String(r.totalBoletos - 1).length;

export const waLink = (msg = "") =>
  `https://wa.me/${SITE.whatsapp}${msg ? `?text=${encodeURIComponent(msg)}` : ""}`;
