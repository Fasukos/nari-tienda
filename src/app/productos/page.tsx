"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { categorias, productos, Categoria } from "@/data/productos";
import ProductCard from "@/components/ProductCard";

export default function ProductosPage() {
  return (
    <Suspense fallback={null}>
      <ProductosContenido />
    </Suspense>
  );
}

function ProductosContenido() {
  const searchParams = useSearchParams();
  const categoriaActiva = searchParams.get("categoria") as Categoria | null;

  const lista = categoriaActiva
    ? productos.filter((p) => p.categoria === categoriaActiva)
    : productos;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">
        Catálogo de productos
      </h1>

      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/productos"
          className={`rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${
            !categoriaActiva
              ? "bg-blue-700 text-white border-blue-700"
              : "bg-white text-neutral-700 border-neutral-300 hover:border-blue-400"
          }`}
        >
          Todos
        </Link>
        {categorias.map((cat) => (
          <Link
            key={cat.id}
            href={`/productos?categoria=${cat.id}`}
            className={`rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${
              categoriaActiva === cat.id
                ? "bg-blue-700 text-white border-blue-700"
                : "bg-white text-neutral-700 border-neutral-300 hover:border-blue-400"
            }`}
          >
            {cat.nombre}
          </Link>
        ))}
      </div>

      {lista.length === 0 ? (
        <p className="text-neutral-500">No hay productos en esta categoría.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
          {lista.map((producto) => (
            <ProductCard key={producto.slug} producto={producto} />
          ))}
        </div>
      )}
    </div>
  );
}
