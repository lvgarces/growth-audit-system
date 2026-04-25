export default function Hero() {
    return (
        <section className="space-y-6 text-center">
            <div className="inline-flex items-center rounded-full border border-zinc-200 bg-white px-4 py-2 text-sm text-zinc-600 shadow-sm dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
                Free Growth Systems Audit
            </div>

            <div className="space-y-4">
                <h1 className="mx-auto max-w-4xl text-4xl font-semibold tracking-tight text-zinc-900 sm:text-5xl md:text-6xl dark:text-zinc-50">
                    Find what’s blocking your growth systems
                </h1>
                <p className="mx-auto max-w-2xl text-lg leading-8 text-zinc-600 sm:text-xl dark:text-zinc-400">
                    Uncover missed opportunities in lead capture, follow-up, and conversion — before they cost you more revenue.
                </p>
            </div>

            <p className="mx-auto max-w-2xl text-base leading-7 text-zinc-500 sm:text-lg dark:text-zinc-500">
                I’ll review your current setup and highlight where automation and stronger systems can move the needle fastest.
            </p>

            <div className="flex justify-center pt-1">
                <span className="inline-flex max-w-lg items-center gap-2 rounded-full border border-violet-200/90 bg-violet-50 px-4 py-2 text-sm font-medium leading-snug text-violet-950 shadow-sm dark:border-violet-500/35 dark:bg-violet-950/70 dark:text-violet-50 dark:shadow-violet-950/30">
                    <span
                        className="h-2 w-2 shrink-0 rounded-full bg-violet-500 shadow-[0_0_0_3px_rgba(139,92,246,0.25)] dark:bg-violet-400 dark:shadow-[0_0_0_3px_rgba(167,139,250,0.2)]"
                        aria-hidden
                    />
                    <span>
                        <span className="font-semibold text-violet-900 dark:text-violet-100">3+ years</span>{" "}
                        building production systems for real users
                    </span>
                </span>
            </div>
        </section>
    );
}