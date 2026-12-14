import Link from "next/link";

export default function NotFound() {
  return (
    <div className="text-center p-10">
      <h1 className="text-4xl font-bold">
        Periodo no encontrado
      </h1>

      <p className="mt-4">
        El periodo que buscas no existe.
      </p>

      <Link href="/periodos" className="underline mt-4 inline-block">
        Volver a los periodos
      </Link>
    </div>
  );
}