"use client";

import { useEffect, useState } from "react";

// ISO code, flag, dial code, name
const COUNTRIES: { iso: string; flag: string; dial: string; name: string }[] = [
  { iso: "IN", flag: "🇮🇳", dial: "+91", name: "India" },
  { iso: "AE", flag: "🇦🇪", dial: "+971", name: "UAE" },
  { iso: "SA", flag: "🇸🇦", dial: "+966", name: "Saudi Arabia" },
  { iso: "QA", flag: "🇶🇦", dial: "+974", name: "Qatar" },
  { iso: "KW", flag: "🇰🇼", dial: "+965", name: "Kuwait" },
  { iso: "OM", flag: "🇴🇲", dial: "+968", name: "Oman" },
  { iso: "BH", flag: "🇧🇭", dial: "+973", name: "Bahrain" },
  { iso: "US", flag: "🇺🇸", dial: "+1", name: "United States" },
  { iso: "CA", flag: "🇨🇦", dial: "+1", name: "Canada" },
  { iso: "GB", flag: "🇬🇧", dial: "+44", name: "United Kingdom" },
  { iso: "IE", flag: "🇮🇪", dial: "+353", name: "Ireland" },
  { iso: "AU", flag: "🇦🇺", dial: "+61", name: "Australia" },
  { iso: "NZ", flag: "🇳🇿", dial: "+64", name: "New Zealand" },
  { iso: "SG", flag: "🇸🇬", dial: "+65", name: "Singapore" },
  { iso: "MY", flag: "🇲🇾", dial: "+60", name: "Malaysia" },
  { iso: "LK", flag: "🇱🇰", dial: "+94", name: "Sri Lanka" },
  { iso: "BD", flag: "🇧🇩", dial: "+880", name: "Bangladesh" },
  { iso: "NP", flag: "🇳🇵", dial: "+977", name: "Nepal" },
  { iso: "PK", flag: "🇵🇰", dial: "+92", name: "Pakistan" },
  { iso: "MV", flag: "🇲🇻", dial: "+960", name: "Maldives" },
  { iso: "DE", flag: "🇩🇪", dial: "+49", name: "Germany" },
  { iso: "FR", flag: "🇫🇷", dial: "+33", name: "France" },
  { iso: "IT", flag: "🇮🇹", dial: "+39", name: "Italy" },
  { iso: "ES", flag: "🇪🇸", dial: "+34", name: "Spain" },
  { iso: "NL", flag: "🇳🇱", dial: "+31", name: "Netherlands" },
  { iso: "SE", flag: "🇸🇪", dial: "+46", name: "Sweden" },
  { iso: "CH", flag: "🇨🇭", dial: "+41", name: "Switzerland" },
  { iso: "JP", flag: "🇯🇵", dial: "+81", name: "Japan" },
  { iso: "KR", flag: "🇰🇷", dial: "+82", name: "South Korea" },
  { iso: "CN", flag: "🇨🇳", dial: "+86", name: "China" },
  { iso: "ZA", flag: "🇿🇦", dial: "+27", name: "South Africa" },
  { iso: "NG", flag: "🇳🇬", dial: "+234", name: "Nigeria" },
  { iso: "KE", flag: "🇰🇪", dial: "+254", name: "Kenya" },
  { iso: "BR", flag: "🇧🇷", dial: "+55", name: "Brazil" },
];

// Time zones that map unambiguously to a country in the list above.
const TZ_TO_ISO: Record<string, string> = {
  "Asia/Kolkata": "IN", "Asia/Calcutta": "IN",
  "Asia/Dubai": "AE", "Asia/Riyadh": "SA", "Asia/Qatar": "QA",
  "Asia/Kuwait": "KW", "Asia/Muscat": "OM", "Asia/Bahrain": "BH",
  "Europe/London": "GB", "Europe/Dublin": "IE",
  "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY", "Asia/Colombo": "LK",
  "Asia/Dhaka": "BD", "Asia/Kathmandu": "NP", "Asia/Katmandu": "NP",
  "Asia/Karachi": "PK", "Indian/Maldives": "MV",
  "Europe/Berlin": "DE", "Europe/Paris": "FR", "Europe/Rome": "IT",
  "Europe/Madrid": "ES", "Europe/Amsterdam": "NL", "Europe/Stockholm": "SE",
  "Europe/Zurich": "CH", "Asia/Tokyo": "JP", "Asia/Seoul": "KR",
  "Asia/Shanghai": "CN", "Africa/Johannesburg": "ZA", "Africa/Lagos": "NG",
  "Africa/Nairobi": "KE", "America/Sao_Paulo": "BR", "Pacific/Auckland": "NZ",
};

const KNOWN = new Set(COUNTRIES.map((c) => c.iso));

/** Guess the visitor's country from the browser (no network call). Defaults to India. */
function detectCountry(): string {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    if (tz && TZ_TO_ISO[tz]) return TZ_TO_ISO[tz];
    if (tz?.startsWith("Australia/")) return "AU";
    if (tz?.startsWith("America/")) {
      // Prefer the locale region to tell the US and Canada apart.
      const region = navigator.languages?.map((l) => l.split("-")[1]?.toUpperCase()).find((r) => r === "CA" || r === "US");
      return region ?? "US";
    }
    for (const lang of navigator.languages ?? [navigator.language]) {
      const region = lang.split("-")[1]?.toUpperCase();
      if (region && KNOWN.has(region)) return region;
    }
  } catch {
    // fall through
  }
  return "IN";
}

export default function PhoneInput({ id = "newsletter-phone" }: { id?: string }) {
  const [iso, setIso] = useState("IN");
  const [number, setNumber] = useState("");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- browser-only detection after hydration
    setIso(detectCountry());
  }, []);

  const country = COUNTRIES.find((c) => c.iso === iso) ?? COUNTRIES[0];

  // If someone types or pastes a full international number, pick the matching code.
  function handleNumber(value: string) {
    const trimmed = value.trim();
    if (trimmed.startsWith("+")) {
      const digits = "+" + trimmed.slice(1).replace(/\D/g, "");
      const match = [...COUNTRIES]
        .sort((a, b) => b.dial.length - a.dial.length)
        .find((c) => digits.startsWith(c.dial));
      if (match) {
        // Keep the current country when it shares the dial code (e.g. US/CA).
        if (match.dial !== country.dial) setIso(match.iso);
        setNumber(trimmed.slice(1).replace(/\D/g, "").slice(match.dial.length - 1));
        return;
      }
    }
    setNumber(value.replace(/[^\d\s-]/g, ""));
  }

  return (
    <div className="flex border-2 border-(--color-brand-border) rounded focus-within:border-(--color-brand-red) transition-colors overflow-hidden">
      <select
        aria-label="Country code"
        value={iso}
        onChange={(e) => setIso(e.target.value)}
        className="bg-neutral-50 border-r-2 border-(--color-brand-border) px-2 py-2 text-black text-sm focus:outline-none cursor-pointer shrink-0"
      >
        {COUNTRIES.map((c) => (
          <option key={c.iso} value={c.iso}>
            {c.flag} {c.dial}
          </option>
        ))}
      </select>
      <input
        id={id}
        type="tel"
        inputMode="tel"
        autoComplete="tel-national"
        placeholder="98765 43210"
        value={number}
        onChange={(e) => handleNumber(e.target.value)}
        className="flex-1 min-w-0 px-3 py-2 text-black focus:outline-none"
      />
      {/* Full number in E.164-ish form for submission */}
      <input type="hidden" name="phone" value={number ? `${country.dial}${number.replace(/\D/g, "")}` : ""} />
    </div>
  );
}
