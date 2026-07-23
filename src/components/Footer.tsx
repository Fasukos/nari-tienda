import Link from "next/link";
import { categorias } from "@/data/productos";
import { WHATSAPP_NUMERO_VISIBLE, linkWhatsApp } from "@/lib/config";

export default function Footer() {
  return (
    <footer className="bg-neutral-900 text-neutral-300 mt-16">
      <div className="mx-auto max-w-6xl px-4 py-10 grid gap-8 sm:grid-cols-3">
        <div>
          <div className="text-white font-bold text-lg mb-2">NARI</div>
          <p className="text-sm text-neutral-400">
            Cámaras de seguridad para tu hogar o negocio. Envíos a nivel
            nacional.
          </p>
        </div>
        <div>
          <div className="text-white font-semibold mb-2">Categorías</div>
          <ul className="space-y-1 text-sm">
            {categorias.map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/productos?categoria=${cat.id}`}
                  className="hover:text-white transition-colors"
                >
                  {cat.nombre}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <div className="text-white font-semibold mb-2">Contacto</div>
          <a
            href={linkWhatsApp("Hola NARI, tengo una pregunta")}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm hover:text-white transition-colors"
          >
            WhatsApp: {WHATSAPP_NUMERO_VISIBLE}
          </a>
          <p className="text-sm text-neutral-400 mt-2">
            Domicilio Bogotá: $10.000
            <br />
            Envío nacional: costo según destino
          </p>
        </div>
      </div>
      <div className="border-t border-neutral-800 py-4 text-center text-xs text-neutral-500">
        © {new Date().getFullYear()} NARI. Todos los derechos reservados.
      </div>
    </footer>
  );
}
