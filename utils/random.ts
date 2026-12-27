import { randomBytes, randomInt } from 'node:crypto';

const LETTERS = 'abcdefghijklmnopqrstuvwxyz';

function randomLetters(length: number): string {
  return Array.from({ length }, () => LETTERS[randomInt(LETTERS.length)]).join('');
}

/** Local date and time as yyyyMMddHHmmss. */
function timestamp(date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, '0');
  return [
    date.getFullYear(),
    pad(date.getMonth() + 1),
    pad(date.getDate()),
    pad(date.getHours()),
    pad(date.getMinutes()),
    pad(date.getSeconds()),
  ].join('');
}

/** Random letters followed by the current date and time, e.g. "kxqmbt20261227230802". */
export function randomUsername(): string {
  return randomLetters(6) + timestamp();
}

export function randomPassword(): string {
  return randomBytes(12).toString('base64url');
}

/** Picks one item. Separate calls are independent, so the same item can come up again. */
export function randomItem<T>(items: readonly T[]): T {
  if (items.length === 0) {
    throw new Error('Cannot pick a random item from an empty list.');
  }
  return items[randomInt(items.length)];
}
