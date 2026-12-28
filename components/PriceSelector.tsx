"use client";

import { useState } from "react";

type Tier = { hp: string; price: number };

type PriceSelectorProps = {
  serviceName: string;
  tiers: Tier[];
  highlighted?: boolean;
};

export default function PriceSelector({
  serviceName,
  tiers,
  highlighted = false,
}: PriceSelectorProps) {
  const [selectedHp, setSelectedHp] = useState(tiers[0].hp);
  const selected = tiers.find((tier) => tier.hp === selectedHp) ?? tiers[0];

  return (
    <div
      className={`rounded-xl border p-4 ${
        highlighted ? "border-white/20 bg-white/10" : "border-sky-200 bg-white/60"
      }`}
    >
      {tiers.length > 1 ? (
        <select
          aria-label={`Select HP size for ${serviceName}`}
          value={selected.hp}
          onChange={(e) => setSelectedHp(e.target.value)}
          className="w-full border border-sky-200 rounded-lg px-3 py-3 bg-white text-navy text-base font-semibold focus:outline-none focus:ring-2 focus:ring-primary"
        >
          {tiers.map((tier) => (
            <option key={tier.hp} value={tier.hp}>
              {tier.hp} — ₱{tier.price.toLocaleString()}
            </option>
          ))}
        </select>
      ) : (
        <p
          className={`py-3 text-base font-semibold ${
            highlighted ? "text-white" : "text-navy"
          }`}
        >
          {selected.hp}
        </p>
      )}
      <p className="mt-3 flex items-baseline justify-between" aria-live="polite">
        <span className={`text-xs ${highlighted ? "text-sky-100" : "text-gray-500"}`}>
          Price per unit
        </span>
        <span
          className={`font-poppins font-extrabold text-2xl ${
            highlighted ? "text-white" : "text-primary"
          }`}
        >
          ₱{selected.price.toLocaleString()}
        </span>
      </p>
    </div>
  );
}
