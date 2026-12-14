export default function PeriodosLayout({ children }) {
  return (
    <section className="min-h-screen">
      <header className="text-center p-10">
        <h1 className="text-4xl font-bold">
          Los periodos históricos de Japón
        </h1>

        <p className="mt-4">
          Explora las diferentes etapas de la historia japonesa.
        </p>
      </header>

      {children}
    </section>
  );
}