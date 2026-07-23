import Link from "next/link";
import { categorias, productos } from "@/data/productos";
import ProductCard from "@/components/ProductCard";

export default function HomePage() {
  const destacados = productos.slice(0, 8);

  return (
    <div>
      <section className="bg-gradient-to-b from-blue-950 to-blue-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:py-24 text-center">
          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight">
            Seguridad para tu hogar y tu negocio
          </h1>
          <p className="mt-4 text-blue-100 text-lg max-w-2xl mx-auto">
            Cámaras exterior, interior y espía. Envíos a nivel nacional,
            garantía de 6 meses y soporte por WhatsApp.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              href="/productos"
              className="rounded-full bg-white text-blue-900 font-semibold px-6 py-3 hover:bg-blue-50 transition-colors"
            >
              Ver catálogo
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {categorias.map((cat) => (
            <Link
              key={cat.id}
              href={`/productos?categoria=${cat.id}`}
              className="rounded-xl border border-neutral-200 bg-white p-5 text-center font-semibold text-neutral-800 hover:border-blue-400 hover:text-blue-700 transition-colors"
            >
              {cat.nombre}
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-10">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="text-2xl font-bold text-neutral-900">
            Productos destacados
          </h2>
          <Link
            href="/productos"
            className="text-sm font-semibold text-blue-700 hover:underline"
          >
            Ver todos
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {destacados.map((producto) => (
            <ProductCard key={producto.slug} producto={producto} />
          ))}
        </div>
      </section>
    </div>
  );
}
