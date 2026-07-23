"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { categorias } from "@/data/productos";
import { useCart } from "@/lib/cart-context";

export default function Header() {
  const { totalItems } = useCart();
  const [menuAbierto, setMenuAbierto] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-neutral-200">
      <div className="mx-auto max-w-6xl px-4 flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 shrink-0">
          <Image
            src="/logo-nari.jpeg"
            alt="NARI"
            width={40}
            height={40}
            className="rounded-full object-cover"
          />
          <span className="font-bold text-lg tracking-tight text-neutral-900">
            NARI
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-6">
          {categorias.map((cat) => (
            <Link
              key={cat.id}
              href={`/productos?categoria=${cat.id}`}
              className="text-sm font-medium text-neutral-700 hover:text-blue-700 transition-colors"
            >
              {cat.nombre}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            href="/carrito"
            className="relative flex items-center gap-1.5 rounded-full bg-blue-700 text-white px-4 py-2 text-sm font-semibold hover:bg-blue-800 transition-colors"
          >
            Carrito
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 flex h-5 w-5 items-center justify-center rounded-full bg-red-600 text-xs font-bold">
                {totalItems}
              </span>
            )}
          </Link>
          <button
            aria-label="Abrir menú"
            className="md:hidden text-neutral-700 text-2xl leading-none"
            onClick={() => setMenuAbierto((v) => !v)}
          >
            ☰
          </button>
        </div>
      </div>

      {menuAbierto && (
        <nav className="md:hidden border-t border-neutral-200 bg-white px-4 py-3 flex flex-col gap-3">
          {categorias.map((cat) => (
            <Link
              key={cat.id}
              href={`/productos?categoria=${cat.id}`}
              className="text-sm font-medium text-neutral-700"
              onClick={() => setMenuAbierto(false)}
            >
              {cat.nombre}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
