"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function ListaPeriodos() {
  const [periodos, setPeriodos] = useState([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function cargarPeriodos() {
      try {
        const respuesta = await fetch("/api/periodos");

        if (!respuesta.ok) {
          throw new Error("No se pudieron cargar los periodos");
        }

        const data = await respuesta.json();
        setPeriodos(data);
      } catch (error) {
        setError(true);
      } finally {
        setCargando(false);
      }
    }

    cargarPeriodos();
  }, []);

  if (cargando) {
    return <p className="text-center p-10">Cargando periodos...</p>;
  }

  if (error) {
    return (
      <p className="text-center p-10">
        Ha ocurrido un error al cargar los periodos.
      </p>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8">
      {periodos.map((item) => (
        <Link
          href={`/periodos/${item.period}`}
          key={item.id}
          className="rounded-xl overflow-hidden shadow-lg hover:scale-105 transition"
        >
          <img
            src={`/Periods/${item.image}`}
            alt={item.period}
            className="w-full h-56 object-cover"
          />

          <div className="p-5">
            <h2 className="text-2xl font-bold">
              {item.period}
            </h2>

            <p>{item.years}</p>
            <p>{item.description}</p>
          </div>
        </Link>
      ))}
    </div>
  );
}