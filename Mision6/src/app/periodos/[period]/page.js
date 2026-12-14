import { getPeriodo } from "../../../lib/periodos";
import { notFound } from "next/navigation";

export default async function PeriodoDetalle({ params }) {
  const { period } = await params;
  const periodo = await getPeriodo(period);

  if (!periodo) {
    notFound();
  }

  return (
    <main className="p-10">
      <h1 className="text-4xl font-bold mb-4">
        {periodo.period}
      </h1>

      <p className="text-xl mb-6">
        {periodo.years}
      </p>

      <img
        src={`/Periods/${periodo.image}`}
        alt={periodo.period}
        className="w-full max-w-100 rounded-xl mb-6"
      />

      <p>{periodo.description}</p>
    </main>
  );
}