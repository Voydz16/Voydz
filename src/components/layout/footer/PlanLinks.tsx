"use client";

import { scrollToElement } from "@/lib/scroll";
import { useSite } from "@/providers/SiteProvider";

const plans = [
  { label: "By project", monthly: false },
  { label: "By month", monthly: true },
];

/** Switches the pricing toggle and scrolls to it. */
export function PlanLinks() {
  const { setMonthly } = useSite();
  return (
    <ul>
      {plans.map((plan) => (
        <li key={plan.label}>
          <button
            type="button"
            onClick={() => {
              setMonthly(plan.monthly);
              scrollToElement("#price");
            }}
          >
            {plan.label}
          </button>
        </li>
      ))}
    </ul>
  );
}
