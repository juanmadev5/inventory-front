const LOCALE = 'es';

/** Joins a product's SKU and name in every product label (`formatProductLabel`, `ProductLabel`). */
export const PRODUCT_LABEL_SEPARATOR = ' · ';
const EMPTY_VALUE = '—';

const dateTimeFormatter = new Intl.DateTimeFormat(LOCALE, {
  dateStyle: 'medium',
  timeStyle: 'short',
});

const dateFormatter = new Intl.DateTimeFormat(LOCALE, { dateStyle: 'medium', timeZone: 'UTC' });

/** A single currency is assumed for v1, per the API's 00-domain-overview.md. */
const moneyFormatter = new Intl.NumberFormat(LOCALE, {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

export function formatDateTime(isoDateTime: string | null | undefined): string {
  return isoDateTime ? dateTimeFormatter.format(new Date(isoDateTime)) : EMPTY_VALUE;
}

/** A `format: date` value (`YYYY-MM-DD`) - formatted in UTC so it never shifts a day. */
export function formatDate(isoDate: string | null | undefined): string {
  return isoDate ? dateFormatter.format(new Date(`${isoDate}T00:00:00Z`)) : EMPTY_VALUE;
}

export function formatMoney(amount: number | null | undefined): string {
  return amount === null || amount === undefined ? EMPTY_VALUE : moneyFormatter.format(amount);
}

export function formatOptional(value: string | number | null | undefined): string {
  return value === null || value === undefined || value === '' ? EMPTY_VALUE : String(value);
}

/** `<input type="datetime-local">` value (local time) to an ISO instant, or undefined. */
export function localDateTimeToIso(localDateTime: string | undefined): string | undefined {
  return localDateTime ? new Date(localDateTime).toISOString() : undefined;
}

/** `<input type="date">` value to the ISO instant its local day starts at. */
export function startOfLocalDayIso(localDate: string | undefined): string | undefined {
  return localDate ? new Date(`${localDate}T00:00:00`).toISOString() : undefined;
}

/** `<input type="date">` value to the ISO instant its local day ends at. */
export function endOfLocalDayIso(localDate: string | undefined): string | undefined {
  return localDate ? new Date(`${localDate}T23:59:59.999`).toISOString() : undefined;
}

const SHORT_ID_LENGTH = 8;

/** Orders have no human number in the API - the id's first block stands in for one. */
export function shortId(id: string): string {
  return id.slice(0, SHORT_ID_LENGTH).toUpperCase();
}

export function toNameMap<TItem extends { id: string }>(
  items: TItem[],
  getName: (item: TItem) => string,
): Map<string, string> {
  return new Map(items.map((item) => [item.id, getName(item)]));
}
