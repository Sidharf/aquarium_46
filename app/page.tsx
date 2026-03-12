import Link from "next/link";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--neutral-background)] font-sans">
      <h1 className="mb-4 text-2xl font-display font-semibold text-[var(--neutral-primary-text)]">
        Aquarium
      </h1>
      <p className="mb-8 text-[var(--neutral-secondary-text)]">
        Interactive 3D fish tank — Screen S1
      </p>
      <Link
        href="/s1"
        className="rounded-full bg-[var(--primary-1)] px-6 py-3 font-medium text-white transition-opacity hover:opacity-90"
      >
        Open tank
      </Link>
    </div>
  );
}
