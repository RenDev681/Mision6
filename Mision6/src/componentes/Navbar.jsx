"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuAbierto, setMenuAbierto] = useState(false);

  function modoOscuro() {
    document.documentElement.classList.toggle("dark");
  }

  return (
    <nav className="w-full p-5 flex justify-between items-center">
      <Link href="/" className="text-2xl font-bold">
        Japón
      </Link>

      <button
        className="md:hidden"
        onClick={() => setMenuAbierto(!menuAbierto)}
      >
        ☰
      </button>

      <div
        className={`${
          menuAbierto ? "flex" : "hidden"
        } md:flex flex-col md:flex-row gap-6`}
      >
        <Link href="/" onClick={() => setMenuAbierto(false)}>
          Inicio
        </Link>

        <Link href="/periodos" onClick={() => setMenuAbierto(false)}>
          Periodos
        </Link>

        <Link href="/historia" onClick={() => setMenuAbierto(false)}>
          Historia
        </Link>

        <button onClick={modoOscuro}>
          Modo oscuro
        </button>
      </div>
    </nav>
  );
}