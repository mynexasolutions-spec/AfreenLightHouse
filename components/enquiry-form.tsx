"use client";

import type { SubmitEvent } from "react";
import { productNames, whatsappUrl } from "@/lib/site";
import { DateField } from "./date-field";
import { Icon, type IconName } from "./icons";

function Label({ icon, id, text }: { icon: IconName; id: string; text: string }) {
  return (
    <>
      <Icon name={icon} className="size-8 text-gold-deep" />
      <label htmlFor={id} className="text-sm leading-tight font-semibold">
        {text}
      </label>
    </>
  );
}

/** The list always opens downwards, so scroll if it would run off the screen. */
function revealList(select: HTMLSelectElement) {
  requestAnimationFrame(() => {
    const last = select.options[select.options.length - 1];
    const overflow = last.getBoundingClientRect().bottom + 24 - innerHeight;
    const header = document.querySelector("header")?.offsetHeight ?? 0;
    const room = select.getBoundingClientRect().top - header - 8;
    const distance = Math.min(overflow, room);
    if (distance > 0) window.scrollBy({ top: distance });
  });
}

export function EnquiryForm() {
  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const date = String(data.get("date")).split("-").reverse().join("-");
    const message = [
      "Hello Afreen Light House, I would like a quote.",
      `Product: ${data.get("product")}`,
      date && `Event date: ${date}`,
      data.get("location") && `Event location: ${data.get("location")}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(whatsappUrl(message), "_blank", "noopener");
  }

  return (
    <form
      onSubmit={submit}
      aria-label="Get a quote on WhatsApp"
      className="relative z-10 grid gap-3 rounded-2xl bg-white p-4 shadow-[0_10px_35px_rgba(67,10,20,0.16)] max-sm:mt-6 sm:-mt-10 md:grid-cols-2 lg:-mt-14 lg:gap-4 min-[77.5rem]:grid-cols-[1.35fr_1fr_1fr_auto] min-[77.5rem]:items-center lg:p-6"
    >
      <div className="field">
        <Label icon="layers" id="product" text="Product" />
        <select
          id="product"
          name="product"
          required
          defaultValue=""
          onClick={(e) => revealList(e.currentTarget)}
          onKeyUp={(e) => revealList(e.currentTarget)}
        >
          <option value="" disabled hidden>
            Select Product
          </option>
          {productNames.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>
      <DateField name="date" label="Event Date" />
      <div className="field">
        <Label icon="pin" id="location" text="Event Location" />
        <input
          id="location"
          name="location"
          placeholder="Enter Location"
          maxLength={120}
        />
      </div>
      <button type="submit" className="btn btn-maroon">
        Get Quote
      </button>
    </form>
  );
}
