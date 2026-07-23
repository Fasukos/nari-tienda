"use client";

import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { Producto } from "@/data/productos";

export interface ItemCarrito {
  slug: string;
  nombre: string;
  imagen: string;
  precioOnline: number;
  precioContraentrega: number;
  incluyeObsequio: boolean;
  cantidad: number;
}

interface CartContextValue {
  items: ItemCarrito[];
  agregar: (producto: Producto) => void;
  quitar: (slug: string) => void;
  actualizarCantidad: (slug: string, cantidad: number) => void;
  vaciar: () => void;
  totalItems: number;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

const STORAGE_KEY = "nari-carrito";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ItemCarrito[]>([]);
  const [cargado, setCargado] = useState(false);

  useEffect(() => {
    const guardado = localStorage.getItem(STORAGE_KEY);
    if (guardado) {
      try {
        setItems(JSON.parse(guardado));
      } catch {
        setItems([]);
      }
    }
    setCargado(true);
  }, []);

  useEffect(() => {
    if (cargado) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    }
  }, [items, cargado]);

  function agregar(producto: Producto) {
    setItems((prev) => {
      const existente = prev.find((i) => i.slug === producto.slug);
      if (existente) {
        return prev.map((i) =>
          i.slug === producto.slug ? { ...i, cantidad: i.cantidad + 1 } : i
        );
      }
      return [
        ...prev,
        {
          slug: producto.slug,
          nombre: producto.nombre,
          imagen: producto.imagen,
          precioOnline: producto.precioOnline,
          precioContraentrega: producto.precioContraentrega,
          incluyeObsequio: producto.incluyeObsequio,
          cantidad: 1,
        },
      ];
    });
  }

  function quitar(slug: string) {
    setItems((prev) => prev.filter((i) => i.slug !== slug));
  }

  function actualizarCantidad(slug: string, cantidad: number) {
    if (cantidad < 1) return;
    setItems((prev) =>
      prev.map((i) => (i.slug === slug ? { ...i, cantidad } : i))
    );
  }

  function vaciar() {
    setItems([]);
  }

  const totalItems = items.reduce((acc, i) => acc + i.cantidad, 0);

  return (
    <CartContext.Provider
      value={{ items, agregar, quitar, actualizarCantidad, vaciar, totalItems }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart debe usarse dentro de CartProvider");
  return ctx;
}
