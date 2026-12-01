"use client";

import { Wheel } from "../os/time-picker";

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const days = Array.from({ length: 31 }, (_, index) => String(index + 1));

export type BirthdayParts = { day: string; month: string; year: string };

export function birthdayParts(date: string): BirthdayParts {
  const [year, month, day] = (date || "2026-01-01").split("-");
  return { day: String(Number(day)), month: months[Number(month) - 1], year };
}

export function getBirthdayDate(parts: BirthdayParts, today: Date) {
  if (!parts.year || !parts.month || !parts.day) return { date: "", error: "" };

  const year = Number(parts.year);
  const month = months.indexOf(parts.month);
  const day = Number(parts.day);
  const date = new Date(year, month, day);
  if (date.getMonth() !== month || date.getDate() !== day) {
    return { date: "", error: "That date doesn’t exist. Check the day and month." };
  }
  if (date > today) return { date: "", error: "Choose today’s date or an earlier one." };

  return {
    date: `${parts.year}-${String(month + 1).padStart(2, "0")}-${parts.day.padStart(2, "0")}`,
    error: "",
  };
}

export function BirthdayPicker({ value, answered, lastYear, onChange }: {
  value: BirthdayParts;
  answered: boolean;
  lastYear: number;
  onChange: (value: BirthdayParts) => void;
}) {
  const years = Array.from({ length: lastYear - 1899 }, (_, index) => String(lastYear - index));
  const columns = [
    { key: "day", label: "Day", options: days },
    { key: "month", label: "Month", options: months },
    { key: "year", label: "Year", options: years },
  ] as const;

  return (
    <div className="os-time-picker" role="group" aria-label="Birthday" aria-describedby="onboarding-birthday-privacy">
      <div className="os-time-wheels onboarding-birthday-wheels">
        {columns.map(({ key, label, options }) => (
          <Wheel key={key} label={label} options={options} wrap={false}
            value={value[key]} answered={answered}
            onChoose={(choice) => onChange({ ...value, [key]: choice })} />
        ))}
      </div>
    </div>
  );
}
