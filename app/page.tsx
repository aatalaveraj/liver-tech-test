import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={100}
          height={20}
          priority
        />
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <Link href="/products" className="px-6 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition">
            View Products
          </Link>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Click the button above to explore our amazing products!
          </p>
        </div>
      </main>
    </div>
  );
}
