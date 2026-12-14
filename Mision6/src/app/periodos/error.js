"use client";

export default function ErrorPeriodos({ reset }) {
  return (
    <div className="text-center p-10">
      <h2 className="text-2xl font-bold">
        Ha ocurrido un error
      </h2>

      <p>No se han podido mostrar los periodos.</p>

      <button
        onClick={() => reset()}
        className="mt-4 bg-japan text-white px-6 py-2 rounded"
      >
        Intentar de nuevo
      </button>
    </div>
  );
}