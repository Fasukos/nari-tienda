import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { productos, formatoPrecio } from "@/data/productos";
import AgregarAlCarrito from "@/components/AgregarAlCarrito";

export function generateStaticParams() {
  return productos.map((p) => ({ slug: p.slug }));
}

export default async function ProductoPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const producto = productos.find((p) => p.slug === slug);

  if (!producto) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <Link
        href="/productos"
        className="text-sm text-neutral-500 hover:text-blue-700 transition-colors"
      >
        ← Volver al catálogo
      </Link>

      <div className="mt-4 grid gap-10 md:grid-cols-2">
        <div className="relative aspect-square rounded-xl overflow-hidden bg-neutral-100">
          <Image
            src={producto.imagen}
            alt={producto.nombre}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
            priority
          />
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900">
            {producto.nombre}
          </h1>
          <p className="mt-2 text-neutral-500">{producto.resumen}</p>

          <div className="mt-5 rounded-xl border border-neutral-200 p-4 space-y-1">
            {producto.precioOnline === producto.precioContraentrega ? (
              <div className="flex items-baseline justify-between">
                <span className="text-sm text-neutral-600">Precio</span>
                <span className="text-xl font-bold text-blue-700">
                  {formatoPrecio(producto.precioOnline)}
                </span>
              </div>
            ) : (
              <>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-neutral-600">
                    Pago online{producto.incluyeObsequio && " (con regalo a elegir)"}
                  </span>
                  <span className="text-xl font-bold text-blue-700">
                    {formatoPrecio(producto.precioOnline)}
                  </span>
                </div>
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-neutral-600">
                    Contraentrega (abono $40.000 + resto al recibir)
                  </span>
                  <span className="text-lg font-semibold text-neutral-700">
                    {formatoPrecio(producto.precioContraentrega)}
                  </span>
                </div>
              </>
            )}
            {producto.precioCombo2 && (
              <div className="flex items-baseline justify-between pt-1 border-t border-neutral-100 mt-1">
                <span className="text-sm text-neutral-600">
                  Combo x2 unidades
                </span>
                <span className="text-lg font-semibold text-green-700">
                  {formatoPrecio(producto.precioCombo2)}
                </span>
              </div>
            )}
          </div>
          {producto.precioCombo2 && (
            <p className="mt-2 text-xs text-neutral-500">
              ¿Quieres 2 unidades al precio de combo? Escríbenos por WhatsApp
              para coordinarlo.
            </p>
          )}

          <ul className="mt-5 space-y-2">
            {producto.caracteristicas.map((c) => (
              <li key={c} className="flex gap-2 text-sm text-neutral-700">
                <span className="text-blue-700">✓</span>
                {c}
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <AgregarAlCarrito producto={producto} />
          </div>

          <p className="mt-4 text-xs text-neutral-400">
            Domicilio Bogotá: $10.000 · Envío nacional: costo según destino ·
            Garantía 6 meses
          </p>
        </div>
      </div>
    </div>
  );
}
