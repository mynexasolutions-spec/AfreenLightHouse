"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "./icons";

const weekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const addDays = (d: Date, n: number) =>
  new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

/** Same day in another month, or that month's last day if it is shorter. */
function addMonths(d: Date, n: number) {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0);
  return new Date(
    last.getFullYear(),
    last.getMonth(),
    Math.min(d.getDate(), last.getDate()),
  );
}

const toIso = (d: Date) =>
  [
    d.getFullYear(),
    String(d.getMonth() + 1).padStart(2, "0"),
    String(d.getDate()).padStart(2, "0"),
  ].join("-");

const format = (d: Date, options: Intl.DateTimeFormatOptions) =>
  d.toLocaleDateString("en-IN", options);

export function DateField({ name, label }: { name: string; label: string }) {
  const [value, setValue] = useState<Date | null>(null);
  // Set on opening, so "today" is the visitor's date and not the build date.
  const [calendar, setCalendar] = useState<{ today: Date; day: Date } | null>(
    null,
  );
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const focusDay = useRef(false);
  const isOpen = calendar !== null;

  useEffect(() => {
    if (isOpen) panel.current?.scrollIntoView({ block: "nearest" });
  }, [isOpen]);

  useEffect(() => {
    if (!calendar || !focusDay.current) return;
    focusDay.current = false;
    panel.current
      ?.querySelector<HTMLElement>("[data-current]")
      ?.focus({ preventScroll: true });
  }, [calendar]);

  function open() {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    focusDay.current = true;
    setCalendar({ today, day: value && value >= today ? value : today });
  }

  function close() {
    setCalendar(null);
    trigger.current?.focus({ preventScroll: true });
  }

  function choose(date: Date | null) {
    setValue(date);
    close();
  }

  function goTo(day: Date) {
    if (calendar) {
      setCalendar({ ...calendar, day: day < calendar.today ? calendar.today : day });
    }
  }

  function moveByKey(event: KeyboardEvent) {
    if (!calendar) return;
    const { day } = calendar;
    const target = {
      ArrowLeft: addDays(day, -1),
      ArrowRight: addDays(day, 1),
      ArrowUp: addDays(day, -7),
      ArrowDown: addDays(day, 7),
      PageUp: addMonths(day, -1),
      PageDown: addMonths(day, 1),
    }[event.key];
    if (!target) return;
    event.preventDefault();
    focusDay.current = true;
    goTo(target);
  }

  return (
    <div
      className="field relative"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setCalendar(null);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape" && isOpen) close();
      }}
    >
      <Icon name="calendar" className="size-8 text-gold-deep" />
      <label
        htmlFor={`${name}-trigger`}
        className="text-sm leading-tight font-semibold"
      >
        {label}
      </label>
      <button
        ref={trigger}
        id={`${name}-trigger`}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-label={`${label}: ${value ? format(value, { dateStyle: "long" }) : "not selected"}`}
        onClick={() => (isOpen ? close() : open())}
        className="field-trigger"
      >
        {value
          ? format(value, { day: "numeric", month: "short", year: "numeric" })
          : "Select Date"}
      </button>
      <input type="hidden" name={name} value={value ? toIso(value) : ""} />

      {calendar && (
        <div
          ref={panel}
          role="dialog"
          aria-label={`Choose ${label.toLowerCase()}`}
          tabIndex={-1}
          className="calendar"
        >
          <Month
            {...calendar}
            value={value}
            onGoTo={goTo}
            onChoose={choose}
            onKeyDown={moveByKey}
          />
        </div>
      )}
    </div>
  );
}

function Month({
  today,
  day,
  value,
  onGoTo,
  onChoose,
  onKeyDown,
}: {
  today: Date;
  day: Date;
  value: Date | null;
  onGoTo: (day: Date) => void;
  onChoose: (date: Date | null) => void;
  onKeyDown: (event: KeyboardEvent) => void;
}) {
  const first = new Date(day.getFullYear(), day.getMonth(), 1);
  const count = new Date(day.getFullYear(), day.getMonth() + 1, 0).getDate();
  const days = Array.from({ length: count }, (_, i) => addDays(first, i));

  return (
    <>
      <div className="flex items-center justify-between">
        <button
          type="button"
          disabled={first <= today}
          onClick={() => onGoTo(addMonths(day, -1))}
          className="calendar-action"
        >
          Prev
        </button>
        <span aria-live="polite" className="font-serif font-bold text-maroon">
          {format(first, { month: "long", year: "numeric" })}
        </span>
        <button
          type="button"
          onClick={() => onGoTo(addMonths(day, 1))}
          className="calendar-action"
        >
          Next
        </button>
      </div>

      <div className="calendar-grid text-sm font-semibold text-muted">
        {weekdays.map((name) => (
          <span key={name} aria-hidden="true" className="py-1 text-center">
            {name}
          </span>
        ))}
      </div>
      <div className="calendar-grid" onKeyDown={onKeyDown}>
        {days.map((date, i) => {
          const isCurrent = +date === +day;
          return (
            <button
              key={+date}
              type="button"
              disabled={date < today}
              tabIndex={isCurrent ? 0 : -1}
              data-current={isCurrent || undefined}
              aria-label={format(date, { dateStyle: "full" })}
              aria-pressed={+date === Number(value)}
              aria-current={+date === +today ? "date" : undefined}
              onClick={() => onChoose(date)}
              style={i === 0 ? { gridColumnStart: first.getDay() + 1 } : undefined}
              className="calendar-day"
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>

      <div className="flex justify-between border-t border-[#eadfd2] pt-1">
        <button
          type="button"
          disabled={!value}
          onClick={() => onChoose(null)}
          className="calendar-action"
        >
          Clear
        </button>
        <button
          type="button"
          onClick={() => onChoose(today)}
          className="calendar-action"
        >
          Today
        </button>
      </div>
    </>
  );
}
