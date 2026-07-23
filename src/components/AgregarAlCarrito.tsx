"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Producto } from "@/data/productos";
import { useCart } from "@/lib/cart-context";

export default function AgregarAlCarrito({ producto }: { producto: Producto }) {
  const { agregar } = useCart();
  const [agregado, setAgregado] = useState(false);
  const router = useRouter();

  function manejarAgregar() {
    agregar(producto);
    setAgregado(true);
    setTimeout(() => setAgregado(false), 2000);
  }

  function comprarAhora() {
    agregar(producto);
    router.push("/carrito");
  }

  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <button
        onClick={manejarAgregar}
        className="flex-1 rounded-full border-2 border-blue-700 text-blue-700 font-semibold px-6 py-3 hover:bg-blue-50 transition-colors"
      >
        {agregado ? "¡Agregado! ✓" : "Agregar al carrito"}
      </button>
      <button
        onClick={comprarAhora}
        className="flex-1 rounded-full bg-blue-700 text-white font-semibold px-6 py-3 hover:bg-blue-800 transition-colors"
      >
        Comprar ahora
      </button>
    </div>
  );
}
