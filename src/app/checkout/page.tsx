"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useCart } from "@/lib/cart-context";
import { formatoPrecio } from "@/data/productos";
import { obsequios } from "@/data/productos";
import { linkWhatsApp } from "@/lib/config";

type MetodoPago = "online" | "contraentrega";

export default function CheckoutPage() {
  const { items, vaciar } = useCart();
  const router = useRouter();

  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");
  const [ciudad, setCiudad] = useState("");
  const [direccion, setDireccion] = useState("");
  const [metodo, setMetodo] = useState<MetodoPago>("contraentrega");
  const [obsequio, setObsequio] = useState(obsequios[0]);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-bold text-neutral-900">
          Tu carrito está vacío
        </h1>
        <Link
          href="/productos"
          className="mt-6 inline-block rounded-full bg-blue-700 text-white font-semibold px-6 py-3 hover:bg-blue-800 transition-colors"
        >
          Ver catálogo
        </Link>
      </div>
    );
  }

  const total = items.reduce(
    (acc, i) =>
      acc +
      (metodo === "online" ? i.precioOnline : i.precioContraentrega) *
        i.cantidad,
    0
  );

  const formularioValido =
    nombre.trim() && telefono.trim() && ciudad.trim() && direccion.trim();

  const hayObsequio =
    metodo === "online" && items.some((i) => i.incluyeObsequio);

  function confirmarPedido() {
    const lineas = items.map(
      (i) =>
        `• ${i.nombre} x${i.cantidad} - ${formatoPrecio(
          (metodo === "online" ? i.precioOnline : i.precioContraentrega) *
            i.cantidad
        )}`
    );

    const mensaje = [
      "Hola NARI, quiero hacer este pedido:",
      "",
      ...lineas,
      "",
      `Total: ${formatoPrecio(total)}`,
      `Método de pago: ${
        metodo === "online" ? "Pago online con tarjeta" : "Contraentrega (abono $40.000)"
      }`,
      hayObsequio ? `Obsequio elegido: ${obsequio}` : "",
      "",
      `Nombre: ${nombre}`,
      `Teléfono: ${telefono}`,
      `Ciudad: ${ciudad}`,
      `Dirección: ${direccion}`,
      metodo === "contraentrega"
        ? "\nTe voy a enviar por aquí el comprobante de pago del abono de $40.000."
        : "",
    ]
      .filter(Boolean)
      .join("\n");

    vaciar();
    window.open(linkWhatsApp(mensaje), "_blank");
    router.push("/");
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-2xl font-bold text-neutral-900 mb-6">
        Finalizar compra
      </h1>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Nombre completo
          </label>
          <input
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            placeholder="Tu nombre"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700 mb-1">
            Teléfono
          </label>
          <input
            value={telefono}
            onChange={(e) => setTelefono(e.target.value)}
            className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            placeholder="300 000 0000"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Ciudad
            </label>
            <input
              value={ciudad}
              onChange={(e) => setCiudad(e.target.value)}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              placeholder="Bogotá"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Dirección
            </label>
            <input
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
              placeholder="Calle 00 # 00-00"
            />
          </div>
        </div>

        <div>
          <div className="block text-sm font-medium text-neutral-700 mb-2">
            Método de pago
          </div>
          <div className="space-y-2">
            <label className="flex items-start gap-3 rounded-lg border border-neutral-300 p-3 cursor-pointer opacity-60">
              <input
                type="radio"
                disabled
                checked={false}
                readOnly
                className="mt-1"
              />
              <div>
                <div className="font-semibold text-neutral-700">
                  Pago online con tarjeta
                </div>
                <div className="text-xs text-neutral-500">
                  Próximamente disponible. Por ahora, usa la opción
                  contraentrega.
                </div>
              </div>
            </label>
            <label className="flex items-start gap-3 rounded-lg border border-blue-400 bg-blue-50 p-3 cursor-pointer">
              <input
                type="radio"
                name="metodo"
                checked={metodo === "contraentrega"}
                onChange={() => setMetodo("contraentrega")}
                className="mt-1"
              />
              <div>
                <div className="font-semibold text-neutral-900">
                  Contraentrega
                </div>
                <div className="text-xs text-neutral-600">
                  Abonas $40.000 y el resto lo paga en efectivo el mensajero
                  de Interrápidísimo al entregar. No incluye obsequio.
                </div>
              </div>
            </label>
          </div>
        </div>

        {hayObsequio && (
          <div>
            <label className="block text-sm font-medium text-neutral-700 mb-1">
              Elige tu obsequio gratis
            </label>
            <select
              value={obsequio}
              onChange={(e) => setObsequio(e.target.value)}
              className="w-full rounded-lg border border-neutral-300 px-3 py-2 focus:border-blue-500 focus:outline-none"
            >
              {obsequios.map((o) => (
                <option key={o} value={o}>
                  {o}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="rounded-xl border border-neutral-200 p-4 flex justify-between">
          <span className="font-semibold text-neutral-700">Total</span>
          <span className="font-bold text-blue-700 text-lg">
            {formatoPrecio(total)}
          </span>
        </div>

        <button
          disabled={!formularioValido}
          onClick={confirmarPedido}
          className="w-full rounded-full bg-green-600 text-white font-semibold px-6 py-3 hover:bg-green-700 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          Confirmar pedido por WhatsApp
        </button>
        <p className="text-xs text-neutral-400 text-center">
          Te llevaremos a nuestro WhatsApp con tu pedido y tus datos ya
          armados.
          {metodo === "contraentrega" &&
            " Ahí mismo nos envías el comprobante de pago del abono de $40.000 y coordinamos la entrega."}
        </p>
      </div>
    </div>
  );
}
