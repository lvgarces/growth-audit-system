const items = [
  {
    title: "Lead capture",
    description:
      "Review how your current setup captures and qualifies interest.",
    icon: "capture" as const,
  },
  {
    title: "Follow-up",
    description:
      "Spot missed automation opportunities after form submission.",
    icon: "follow" as const,
  },
  {
    title: "Conversion",
    description:
      "Identify friction points affecting lead-to-conversation flow.",
    icon: "convert" as const,
  },
];

function TrustIcon({ type }: { type: (typeof items)[number]["icon"] }) {
  const cls =
    "h-5 w-5 shrink-0 text-zinc-400 transition group-hover:text-violet-500 dark:text-zinc-500 dark:group-hover:text-violet-300";

  if (type === "capture") {
    return (
      <svg
        className={cls}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.75 15.75V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-7.5A2.25 2.25 0 016 8.25h2.25m9 0V6A2.25 2.25 0 0015 3.75h-4.5A2.25 2.25 0 008.25 6v2.25M12 8.25h.008v.008H12V8.25zm0 3.75h.008v.008H12V12zm0 3.75h.008v.008H12v-.008zM8.25 8.25h.008v.008H8.25V8.25zm0 3.75h.008v.008H8.25V12zm0 3.75h.008v.008H8.25v-.008zM16.5 8.25h.008v.008H16.5V8.25zm0 3.75h.008v.008H16.5V12zm0 3.75h.008v.008H16.5v-.008z"
        />
      </svg>
    );
  }

  if (type === "follow") {
    return (
      <svg
        className={cls}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0l3.181 3.183a8.25 8.25 0 0013.803-3.7M4.031 9.865a8.25 8.25 0 0113.803-3.7l3.181 3.182m0-4.991v4.99"
        />
      </svg>
    );
  }

  return (
    <svg
      className={cls}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941"
      />
    </svg>
  );
}

export default function TrustBar() {
  return (
    <section className="mx-auto grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-3">
      {items.map((item) => (
        <div
          key={item.title}
          className="group rounded-3xl border border-zinc-200 bg-white p-5 shadow-sm transition duration-200 ease-out will-change-transform hover:-translate-y-[4px] hover:shadow-lg hover:shadow-zinc-900/12 dark:border-zinc-800 dark:bg-zinc-900 dark:shadow-zinc-950/40 dark:hover:shadow-black/45"
        >
          <div className="mb-3 flex justify-center sm:justify-start">
            <TrustIcon type={item.icon} />
          </div>
          <h3 className="text-base font-semibold text-zinc-900 dark:text-zinc-50">
            {item.title}
          </h3>
          <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
            {item.description}
          </p>
        </div>
      ))}
    </section>
  );
}
