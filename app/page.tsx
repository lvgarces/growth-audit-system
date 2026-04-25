import AuditForm from "./components/AuditForm";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";

export default function Home() {
  return (
    <div className="min-h-dvh bg-zinc-50 font-sans text-zinc-900 antialiased dark:bg-gradient-to-b dark:from-zinc-950 dark:to-zinc-900 dark:text-zinc-50">
      <main className="mx-auto flex w-full max-w-5xl flex-col gap-12 px-4 py-12 sm:gap-14 sm:px-6 sm:py-16 md:gap-16 md:py-20 lg:px-8">
        <div className="animate-enter">
          <Hero />
        </div>
        <div className="animate-enter animate-enter-delay-1">
          <AuditForm />
        </div>
        <div className="animate-enter animate-enter-delay-2">
          <TrustBar />
        </div>
      </main>
    </div>
  );
}
