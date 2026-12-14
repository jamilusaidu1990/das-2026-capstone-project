// Input rules shared by the Build 1 in-memory store and the Build 4 services.
// Pure functions: they return a clean value or throw a DomainError.

import { DomainError } from "./errors.js";

export const MAX_TICKETS_PER_BOOKING = 10;

export function requireText(value, field) {
  if (typeof value !== "string" || value.trim() === "") {
    throw new DomainError("VALIDATION", `${field} is required`);
  }
  return value.trim();
}

export function requireWholeNumber(value, field, min) {
  if (!Number.isInteger(value) || value < min) {
    throw new DomainError(
      "VALIDATION",
      `${field} must be a whole number of at least ${min}`,
    );
  }
  return value;
}

export function requireDate(value, field) {
  const invalidDate = () =>
    new DomainError("VALIDATION", `${field} must be a valid date`);

  if (typeof value !== "string") {
    throw invalidDate();
  }

  const dateOnly = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  const dateTime =
    /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2}):(\d{2})(\.\d+)?(Z|[+-]\d{2}:\d{2})$/.exec(
      value,
    );

  const match = dateOnly || dateTime;

  if (!match) {
    throw invalidDate();
  }

  const [, yearText, monthText, dayText] = match;
  const year = Number(yearText);
  const month = Number(monthText);
  const day = Number(dayText);

  const leapYear = year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);

  const daysInMonth = [
    31,
    leapYear ? 29 : 28,
    31,
    30,
    31,
    30,
    31,
    31,
    30,
    31,
    30,
    31,
  ];

  if (month < 1 || month > 12 || day < 1 || day > daysInMonth[month - 1]) {
    throw invalidDate();
  }

  if (dateTime) {
    const hour = Number(match[4]);
    const minute = Number(match[5]);
    const second = Number(match[6]);
    const offset = match[8];

    if (
      hour > 23 ||
      minute > 59 ||
      second > 59 ||
      (offset !== "Z" &&
        (Number(offset.slice(1, 3)) > 23 || Number(offset.slice(4, 6)) > 59))
    ) {
      throw invalidDate();
    }
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw invalidDate();
  }

  return date.toISOString();
}

export function requireQuantity(quantity) {
  if (
    !Number.isInteger(quantity) ||
    quantity < 1 ||
    quantity > MAX_TICKETS_PER_BOOKING
  ) {
    throw new DomainError(
      "VALIDATION",
      `quantity must be between 1 and ${MAX_TICKETS_PER_BOOKING}`,
    );
  }
  return quantity;
}

export function seatsLeft(tier) {
  return tier.capacity - tier.sold;
}

// The SOLD_OUT error, with a message that says how many seats are left.
export function soldOutError(tier) {
  const left = seatsLeft(tier);
  const message =
    left <= 0
      ? `${tier.name} is sold out`
      : `Only ${left} ticket(s) left in ${tier.name}`;
  return new DomainError("SOLD_OUT", message, { seatsLeft: Math.max(left, 0) });
}

export function assertSeatsAvailable(tier, quantity) {
  if (seatsLeft(tier) < quantity) throw soldOutError(tier);
}
