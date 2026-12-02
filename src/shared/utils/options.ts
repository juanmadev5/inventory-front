import type { SelectOption } from '../components/OptionSelect';

export function toSelectOptions<TItem extends { id: string }>(
  items: TItem[],
  getLabel: (item: TItem) => string,
): SelectOption[] {
  return items.map((item) => ({ value: item.id, label: getLabel(item) }));
}

export function labelsToSelectOptions<TValue extends string>(
  labels: Record<TValue, string>,
  values: TValue[] = Object.keys(labels) as TValue[],
): SelectOption[] {
  return values.map((value) => ({ value, label: labels[value] }));
}
