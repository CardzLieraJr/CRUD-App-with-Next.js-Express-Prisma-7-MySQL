import Link from "next/link";

export default function Home() {
  return (
    <main className="flex h-screen justify-center items-center">
      <Link
        href="/products"
        className="bg-blue-600 text-white px-6 py-3 rounded"
      >
        Open Product CRUD
      </Link>
    </main>
  );
}