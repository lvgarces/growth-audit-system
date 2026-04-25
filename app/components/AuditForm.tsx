"use client";

import { useState } from "react";

type FormState = {
  name: string;
  workEmail: string;
  company: string;
  websiteUrl: string;
  goal: string;
};

export default function AuditForm() {
  const [formData, setFormData] = useState<FormState>({
    name: "",
    workEmail: "",
    company: "",
    websiteUrl: "",
    goal: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setIsSubmitting(true);
    setMessage(null);
    setError(null);

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        setError(
          result.message ||
            "We couldn’t complete that request. Please try again in a moment."
        );
        return;
      }

      setMessage(
        result.message ??
          "Thanks—your free growth audit request is in. I’ll review what you shared and follow up at your work email soon."
      );
      setFormData({
        name: "",
        workEmail: "",
        company: "",
        websiteUrl: "",
        goal: "",
      });
    } catch (err) {
      console.error(err);
      setError(
        "We couldn’t send your request right now. Please wait a moment and try again. If it keeps happening, refresh the page or check your connection."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="mx-auto w-full max-w-3xl rounded-3xl border border-zinc-800 bg-zinc-900 p-6 shadow-sm sm:p-8">
      <div className="mb-6 space-y-2 text-left">
        <h2 className="text-2xl font-semibold text-white">
          Request your free audit
        </h2>
        <p className="text-sm leading-6 text-zinc-400 sm:text-base">
          Share a few details about your business and I’ll review your current
          lead flow, follow-up opportunities, and areas for improvement.
        </p>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-zinc-300">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              placeholder="Your name"
              value={formData.name}
              onChange={handleChange}
              className="w-full rounded-2xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-400"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="workEmail"
              className="text-sm font-medium text-zinc-300"
            >
              Work email
            </label>
            <input
              id="workEmail"
              name="workEmail"
              type="email"
              placeholder="you@company.com"
              value={formData.workEmail}
              onChange={handleChange}
              className="w-full rounded-2xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-400"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div className="space-y-2">
            <label
              htmlFor="company"
              className="text-sm font-medium text-zinc-300"
            >
              Company
            </label>
            <input
              id="company"
              name="company"
              type="text"
              placeholder="Your company"
              value={formData.company}
              onChange={handleChange}
              className="w-full rounded-2xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-400"
            />
          </div>

          <div className="space-y-2">
            <label
              htmlFor="websiteUrl"
              className="text-sm font-medium text-zinc-300"
            >
              Website URL
            </label>
            <input
              id="websiteUrl"
              name="websiteUrl"
              type="url"
              placeholder="https://yourwebsite.com"
              value={formData.websiteUrl}
              onChange={handleChange}
              className="w-full rounded-2xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-400"
            />
          </div>
        </div>

        <div className="space-y-2">
          <label htmlFor="goal" className="text-sm font-medium text-zinc-300">
            What do you want to improve?
          </label>
          <select
            id="goal"
            name="goal"
            value={formData.goal}
            onChange={handleChange}
            className="w-full rounded-2xl border border-zinc-700 bg-black px-4 py-3 text-white outline-none transition focus:border-zinc-400"
          >
            <option value="" disabled>
              Select an option
            </option>
            <option value="more-leads">More leads</option>
            <option value="better-follow-up">Better follow-up</option>
            <option value="higher-conversion">Higher conversion</option>
            <option value="better-automation">Better automation</option>
          </select>
        </div>

        {message && (
          <p className="text-sm font-medium text-green-400">{message}</p>
        )}

        {error && <p className="text-sm font-medium text-red-400">{error}</p>}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full rounded-2xl bg-white px-5 py-3 text-sm font-medium text-black transition hover:bg-zinc-200 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {isSubmitting ? "Submitting..." : "Get my free audit"}
        </button>
      </form>
    </section>
  );
}