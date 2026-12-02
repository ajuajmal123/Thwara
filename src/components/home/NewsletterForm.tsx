"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import PhoneInput from "@/components/home/PhoneInput";
import { subscribeNewsletterAction, type NewsletterState } from "@/app/newsletter/actions";

const initialState: NewsletterState = { status: "idle", message: "" };

export default function NewsletterForm() {
  const [state, formAction, pending] = useActionState(subscribeNewsletterAction, initialState);
  // Controlled so values survive React's automatic form reset after an error.
  const [email, setEmail] = useState("");
  const [agreed, setAgreed] = useState(false);

  if (state.status === "success") {
    return (
      <div className="w-full max-w-lg flex flex-col items-center gap-2 py-6 text-center" role="status">
        <span className="text-4xl text-(--color-brand-red)">✦</span>
        <p className="text-black font-bold text-lg">{state.message}</p>
        <p className="text-neutral-500 text-sm">New writing will reach you when it&apos;s ready.</p>
      </div>
    );
  }

  return (
    <form action={formAction} className="w-full max-w-lg flex flex-col gap-4">
      <div className="flex flex-col gap-1">
        <label htmlFor="newsletter-email" className="text-black font-bold uppercase text-xs">Email Address</label>
        <input
          id="newsletter-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="hello@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border-2 border-(--color-brand-border) rounded px-3 py-2 text-black focus:outline-none focus:border-(--color-brand-red) transition-colors"
        />
      </div>
      <div className="flex flex-col gap-1">
        <label htmlFor="newsletter-phone" className="text-black font-bold uppercase text-xs">WhatsApp Number</label>
        <PhoneInput id="newsletter-phone" />
      </div>
      <div className="flex items-center gap-2 mt-1">
        <input
          type="checkbox"
          id="privacy-newsletter"
          name="agreed"
          required
          checked={agreed}
          onChange={(e) => setAgreed(e.target.checked)}
          className="w-4 h-4 accent-black border-(--color-brand-border) rounded cursor-pointer"
        />
        <label htmlFor="privacy-newsletter" className="text-xs text-black font-medium">
          I agree to the <Link href="/privacy-policy.pdf" target="_blank" className="font-bold underline text-(--color-brand-red)">Privacy Policy</Link>
        </label>
      </div>
      {state.status === "error" && (
        <p className="text-sm font-bold text-(--color-brand-red)" role="alert">{state.message}</p>
      )}
      <button
        type="submit"
        disabled={pending}
        className="bg-black text-white font-bold text-sm py-3 rounded hover:bg-(--color-brand-red) transition-colors mt-2 flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-wait"
      >
        {pending ? "SUBSCRIBING…" : "SUBSCRIBE"} <span className="text-lg text-(--color-brand-border) font-bold">→</span>
      </button>
    </form>
  );
}
