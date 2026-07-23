import Link from "next/link";
import Image from "next/image";
import { Producto, formatoPrecio } from "@/data/productos";

export default function ProductCard({ producto }: { producto: Producto }) {
  return (
    <Link
      href={`/productos/${producto.slug}`}
      className="group flex flex-col rounded-xl border border-neutral-200 overflow-hidden bg-white hover:shadow-lg transition-shadow"
    >
      <div className="relative aspect-square bg-neutral-100 overflow-hidden">
        <Image
          src={producto.imagen}
          alt={producto.nombre}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
          sizes="(max-width: 768px) 50vw, 25vw"
        />
      </div>
      <div className="flex flex-col gap-1 p-4">
        <h3 className="font-semibold text-neutral-900 leading-snug">
          {producto.nombre}
        </h3>
        <p className="text-sm text-neutral-500 line-clamp-2">
          {producto.resumen}
        </p>
        {producto.precioOnline === producto.precioContraentrega ? (
          <div className="mt-2">
            <span className="text-lg font-bold text-blue-700">
              {formatoPrecio(producto.precioOnline)}
            </span>
          </div>
        ) : (
          <>
            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-lg font-bold text-blue-700">
                {formatoPrecio(producto.precioOnline)}
              </span>
              <span className="text-xs text-neutral-400">pago online</span>
            </div>
            <div className="text-xs text-neutral-500">
              Contraentrega: {formatoPrecio(producto.precioContraentrega)}
            </div>
          </>
        )}
      </div>
    </Link>
  );
}
