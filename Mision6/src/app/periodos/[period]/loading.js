export default function Loading() {
  return (
    <main className="max-w-5xl mx-auto p-8 animate-pulse">
      <div className="h-10 w-1/2 bg-gray-300 dark:bg-gray-700 rounded mb-6" />

      <div className="h-6 w-1/3 bg-gray-300 dark:bg-gray-700 rounded mb-8" />

      <div className="h-72 w-full bg-gray-300 dark:bg-gray-700 rounded-xl mb-8" />

      <div className="h-5 w-full bg-gray-300 dark:bg-gray-700 rounded mb-3" />
      <div className="h-5 w-4/5 bg-gray-300 dark:bg-gray-700 rounded" />
    </main>
  );
}