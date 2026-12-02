"use server";

import { getSupabaseAdmin, getSupabase } from "@/lib/supabase";

export type NewsletterState = {
  status: "idle" | "success" | "error";
  message: string;
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+[1-9]\d{6,14}$/; // E.164

export async function subscribeNewsletterAction(
  _prev: NewsletterState,
  formData: FormData,
): Promise<NewsletterState> {
  const email = String(formData.get("email") ?? "").trim().toLowerCase();
  const phone = String(formData.get("phone") ?? "").trim();
  const agreed = formData.get("agreed") === "on";

  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { status: "error", message: "Please enter a valid email address." };
  }
  if (phone && !PHONE_RE.test(phone)) {
    return { status: "error", message: "Please enter a valid WhatsApp number." };
  }
  if (!agreed) {
    return { status: "error", message: "Please agree to the Privacy Policy." };
  }

  const supabase = getSupabaseAdmin() || getSupabase();
  if (!supabase) {
    console.error("[Newsletter] Supabase is not configured.");
    return { status: "error", message: "Subscriptions are unavailable right now. Please try again later." };
  }

  const { error } = await supabase
    .from("newsletter_subscribers")
    .insert([{ email, phone: phone || null, agreed_to_privacy: true }]);

  if (error) {
    // Unique violation → already on the list; treat as success.
    if (error.code === "23505") {
      return { status: "success", message: "You're already subscribed — thank you!" };
    }
    console.error("[Newsletter insert error]:", error.message);
    return { status: "error", message: "Something went wrong. Please try again." };
  }

  return { status: "success", message: "Thank you for subscribing!" };
}
