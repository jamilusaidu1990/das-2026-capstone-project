// Input rules shared by the domain and services.
// These are pure functions: they return a valid value or throw DomainError.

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
  if (typeof value !== "string") {
    throw new DomainError("VALIDATION", `${field} must be a valid ISO date`);
  }

  const dateOnlyPattern = /^\d{4}-\d{2}-\d{2}$/;

  const dateTimePattern =
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d+)?(?:Z|[+-]\d{2}:\d{2})$/;

  if (!dateOnlyPattern.test(value) && !dateTimePattern.test(value)) {
    throw new DomainError("VALIDATION", `${field} must be a valid ISO date`);
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    throw new DomainError("VALIDATION", `${field} must be a valid ISO date`);
  }

  const [year, month, day] = value.split("T")[0].split("-").map(Number);

  const calendarDate = new Date(0);
  calendarDate.setUTCHours(0, 0, 0, 0);
  calendarDate.setUTCFullYear(year, month - 1, day);
  if (
    calendarDate.getUTCFullYear() !== year ||
    calendarDate.getUTCMonth() !== month - 1 ||
    calendarDate.getUTCDate() !== day
  ) {
    throw new DomainError("VALIDATION", `${field} must be a valid ISO date`);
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

export function assertSeatsAvailable(tier, quantity) {
  const left = seatsLeft(tier);

  if (left < quantity) {
    const message =
      left === 0
        ? `${tier.name} is sold out`
        : `Only ${left} ticket(s) left in ${tier.name}`;

    throw new DomainError("SOLD_OUT", message, {
      seatsLeft: left,
    });
  }
}
