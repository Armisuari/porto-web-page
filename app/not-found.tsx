import Link from "next/link";
import { Icon } from "@/components/ui/Icon";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
      <p className="font-mono text-6xl font-bold text-accent sm:text-8xl">404</p>
      <h1 className="mt-4 font-mono text-xl text-heading sm:text-2xl">
        Signal lost.
      </h1>
      <p className="mt-3 max-w-md text-foreground/75">
        The page or project you&apos;re looking for isn&apos;t on this board.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-lg border border-accent/40 px-5 py-2.5 font-mono text-sm text-accent transition-colors hover:border-accent hover:bg-accent/5"
      >
        <Icon name="arrow-left" size={16} />
        Back home
      </Link>
    </main>
  );
}
