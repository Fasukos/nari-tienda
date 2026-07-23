"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatoPrecio } from "@/data/productos";

export default function CarritoPage() {
  const { items, quitar, actualizarCantidad } = useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">
          Tu carrito está vacío
        </h1>
        <p className="mt-2 text-neutral-500">
          Explora el catálogo y agrega los productos que quieras.
        </p>
        <Link
          href="/productos"
          className="mt-6 inline-block rounded-full bg-blue-700 text-white font-semibold px-6 py-3 hover:bg-blue-800 transition-colors"
        >
          Ver catálogo
        </Link>
      </div>
    );
  }

  const totalOnline = items.reduce(
    (acc, i) => acc + i.precioOnline * i.cantidad,
    0
  );
  const totalContraentrega = items.reduce(
    (acc, i) => acc + i.precioContraentrega * i.cantidad,
    0
  );

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">Tu carrito</h1>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.slug}
            className="flex gap-4 rounded-xl border border-neutral-200 p-4"
          >
            <div className="relative h-20 w-20 shrink-0 rounded-lg overflow-hidden bg-neutral-100">
              <Image
                src={item.imagen}
                alt={item.nombre}
                fill
                className="object-cover"
                sizes="80px"
              />
            </div>
            <div className="flex-1">
              <div className="font-semibold text-neutral-900">
                {item.nombre}
              </div>
              <div className="text-sm text-blue-700 font-semibold">
                {formatoPrecio(item.precioOnline)}{" "}
                <span className="text-neutral-400 font-normal">
                  pago online
                </span>
              </div>
              <div className="mt-2 flex items-center gap-2">
                <button
                  onClick={() =>
                    actualizarCantidad(item.slug, item.cantidad - 1)
                  }
                  className="h-7 w-7 rounded-full border border-neutral-300 text-neutral-600 hover:border-blue-400"
                >
                  −
                </button>
                <span className="w-6 text-center">{item.cantidad}</span>
                <button
                  onClick={() =>
                    actualizarCantidad(item.slug, item.cantidad + 1)
                  }
                  className="h-7 w-7 rounded-full border border-neutral-300 text-neutral-600 hover:border-blue-400"
                >
                  +
                </button>
                <button
                  onClick={() => quitar(item.slug)}
                  className="ml-3 text-xs text-red-600 hover:underline"
                >
                  Quitar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-8 rounded-xl border border-neutral-200 p-5 space-y-2">
        <div className="flex justify-between text-sm text-neutral-600">
          <span>Total pagando online</span>
          <span className="font-semibold text-blue-700">
            {formatoPrecio(totalOnline)}
          </span>
        </div>
        <div className="flex justify-between text-sm text-neutral-600">
          <span>Total contraentrega</span>
          <span className="font-semibold">
            {formatoPrecio(totalContraentrega)}
          </span>
        </div>
      </div>

      <Link
        href="/checkout"
        className="mt-6 block w-full rounded-full bg-blue-700 text-white text-center font-semibold px-6 py-3 hover:bg-blue-800 transition-colors"
      >
        Continuar con la compra
      </Link>
    </div>
  );
}
