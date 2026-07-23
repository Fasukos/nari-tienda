export type Categoria = "exterior" | "interior" | "espia" | "combos";

export interface Producto {
  slug: string;
  nombre: string;
  categoria: Categoria;
  precioOnline: number;
  precioContraentrega: number;
  resumen: string;
  caracteristicas: string[];
  imagen: string;
  incluyeObsequio: boolean;
}

export const categorias: { id: Categoria; nombre: string }[] = [
  { id: "exterior", nombre: "Cámaras Exterior" },
  { id: "interior", nombre: "Cámaras Interior" },
  { id: "espia", nombre: "Cámaras Espía" },
  { id: "combos", nombre: "Combos" },
];

export const obsequios = [
  "Mini cámara espía A9",
  "Tarjeta Micro SD 32GB",
  "Audífonos Bluetooth",
  "Masajeador de percusión",
  "Lámpara solar",
  "Prensa francesa",
  "Difusor de olores",
  "Licuadora portátil",
  "Candado de moto con alarma",
];

export const productos: Producto[] = [
  {
    slug: "pulpo-3-lentes",
    nombre: "Cámara Pulpo 3 Lentes",
    categoria: "exterior",
    precioOnline: 175000,
    precioContraentrega: 230000,
    resumen: "Mayor cobertura para exterior, sin puntos ciegos.",
    caracteristicas: [
      "3 lentes de 12MP cada uno - mayor cobertura",
      "Visión nocturna a color",
      "Seguimiento móvil y zoom x10",
      "Resistente al exterior (IP67)",
      "Monitoreo desde tu celular",
    ],
    imagen: "/productos/pulpo-3-lentes.jpg",
    incluyeObsequio: true,
  },
  {
    slug: "pulpo-solar",
    nombre: "Cámara Pulpo Solar 3 Lentes",
    categoria: "exterior",
    precioOnline: 250000,
    precioContraentrega: 300000,
    resumen: "3 lentes con panel solar incluido, sin cables.",
    caracteristicas: [
      "Panel solar incluido - sin cables",
      "3 lentes 360° cada uno, 12MP",
      "Conexión WiFi o 4G",
      "Visión nocturna a color",
      "Alarma con luz intermitente",
      "Resistente al clima",
    ],
    imagen: "/productos/pulpo-solar.png",
    incluyeObsequio: true,
  },
  {
    slug: "ptz-triple-lente",
    nombre: "Cámara PTZ Triple Lente",
    categoria: "exterior",
    precioOnline: 190000,
    precioContraentrega: 230000,
    resumen: "Seguridad total en 3 direcciones.",
    caracteristicas: [
      "Triple lente - cobertura panorámica",
      "Movimiento horizontal y vertical (PTZ)",
      "Conexión WiFi fácil de instalar",
      "Audio bidireccional",
      "Visión nocturna a color",
      "Soporta tarjeta SD hasta 128GB",
    ],
    imagen: "/productos/ptz-triple-lente.png",
    incluyeObsequio: true,
  },
  {
    slug: "pulpo-pro-wifi",
    nombre: "Cámara Pulpo 3 Lentes PRO WiFi",
    categoria: "exterior",
    precioOnline: 190000,
    precioContraentrega: 230000,
    resumen: "Vigila todo, sin puntos ciegos. Con sirena de alarma.",
    caracteristicas: [
      "3 lentes HD - mayor cobertura",
      "Sirena de alarma integrada",
      "Detección de movimiento con alerta al celular",
      "Audio bidireccional",
      "Graba y guarda tus videos de forma segura",
    ],
    imagen: "/productos/pulpo-pro-wifi.png",
    incluyeObsequio: true,
  },
  {
    slug: "interior-wifi",
    nombre: "Cámara Interior WiFi",
    categoria: "interior",
    precioOnline: 80000,
    precioContraentrega: 120000,
    resumen: "Monitorea tu hogar desde cualquier lugar.",
    caracteristicas: [
      "Visión HD día y noche",
      "Detección de movimiento con alerta",
      "Audio bidireccional",
      "Conexión WiFi fácil de configurar",
      "Multiusuario - comparte el acceso con tu familia",
      "Ranura Micro SD hasta 128GB",
    ],
    imagen: "/productos/interior-wifi.png",
    incluyeObsequio: true,
  },
  {
    slug: "interior-pantalla",
    nombre: "Cámara Interior con Pantalla",
    categoria: "interior",
    precioOnline: 90000,
    precioContraentrega: 130000,
    resumen: "Seguridad y tranquilidad 24/7, con pantalla incorporada.",
    caracteristicas: [
      "Pantalla incorporada",
      "Visión HD día y noche",
      "Detección de movimiento con alerta",
      "Audio bidireccional",
      "Conexión WiFi fácil de configurar",
      "Ranura Micro SD hasta 128GB",
    ],
    imagen: "/productos/interior-pantalla.png",
    incluyeObsequio: true,
  },
  {
    slug: "mini-espia",
    nombre: "Mini Cámara Espía",
    categoria: "espia",
    precioOnline: 120000,
    precioContraentrega: 160000,
    resumen: "Discreta, pequeña y efectiva. Vigila donde nadie sospecha.",
    caracteristicas: [
      "Cámara HD oculta",
      "Visión nocturna",
      "Grabación continua",
      "Detección de movimiento",
      "Diseño discreto, pasa desapercibida",
    ],
    imagen: "/productos/mini-espia.png",
    incluyeObsequio: true,
  },
  {
    slug: "reloj-digital-espia",
    nombre: "Reloj Digital Espía",
    categoria: "espia",
    precioOnline: 120000,
    precioContraentrega: 160000,
    resumen: "Reloj digital con cámara oculta. Nadie notará que está grabando.",
    caracteristicas: [
      "Cámara HD oculta dentro de un reloj digital funcional",
      "Visión nocturna",
      "Grabación continua",
      "Detección de movimiento",
      "Pasa desapercibido sobre cualquier mesa",
    ],
    imagen: "/productos/reloj-digital-espia.png",
    incluyeObsequio: true,
  },
  {
    slug: "reloj-pared-espia",
    nombre: "Reloj de Pared Espía",
    categoria: "espia",
    precioOnline: 230000,
    precioContraentrega: 280000,
    resumen: "Discreto, elegante y efectivo. Vigila donde nadie sospecha.",
    caracteristicas: [
      "Cámara HD oculta dentro de un reloj de pared funcional",
      "Visión nocturna",
      "Grabación continua",
      "Detección de movimiento",
      "Funciona como reloj de pared normal",
    ],
    imagen: "/productos/reloj-pared-espia.png",
    incluyeObsequio: true,
  },
  {
    slug: "combo-seguridad",
    nombre: "Combo Seguridad (Exterior + Interior)",
    categoria: "combos",
    precioOnline: 210000,
    precioContraentrega: 250000,
    resumen: "Vigila tu hogar desde dentro y fuera. Cámara Pulpo + Cámara Interior.",
    caracteristicas: [
      "Cámara Pulpo Ojo de Dios (exterior) - 3 lentes, sin puntos ciegos",
      "Cámara Interior giro 360°",
      "Visión nocturna a color en ambas",
      "Monitoreo desde tu celular",
      "Audio bidireccional en ambas cámaras",
      "Resistente IP67 (cámara exterior)",
    ],
    imagen: "/productos/combo-seguridad.jpg",
    incluyeObsequio: true,
  },
];

export function formatoPrecio(valor: number): string {
  return "$" + valor.toLocaleString("es-CO");
}
