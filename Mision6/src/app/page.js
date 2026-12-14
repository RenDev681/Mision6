import Link from "next/link";

export default function Home() {
  return (
    <main>
      <section className="hero-bg min-h-screen flex flex-col justify-center items-center text-center p-8">
        <h1 className="text-5xl md:text-7xl font-bold mb-6">
          Historia de Japón
        </h1>

        <p className="text-xl mb-8">
          Descubre la evolución histórica de Japón a través de los siglos.
        </p>

        <Link
          href="/periodos"
          className="bg-japan text-white px-8 py-3 rounded-lg"
        >
          Explorar periodos
        </Link>
      </section>
    </main>
  );
}