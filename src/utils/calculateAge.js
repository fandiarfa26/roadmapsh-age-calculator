import { DateTime } from 'luxon';

export function calculateAge(birthDate) {
  const today = DateTime.now().startOf('day');

  let years = today.year - birthDate.year;
  let months = today.month - birthDate.month;
  let days = today.day - birthDate.day;

  if (days < 0) {
    months -= 1;
    days += today.minus({ months: 1 }).daysInMonth;
  }

  if (months < 0) {
    years -= 1;
    months += 12;
  }

  return { years, months, days };
}

export function validateBirthDate({ empty, valid, date }) {
  if (empty) {
    return 'Please enter your birth date.';
  }

  if (!valid) {
    return 'Please enter a valid date in DD/MM/YYYY format.';
  }

  if (date > DateTime.now().startOf('day')) {
    return 'Birth date cannot be in the future.';
  }

  return null;
}
