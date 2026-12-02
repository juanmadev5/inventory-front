import { CycleCountStatus, type CycleCountLine } from '../types/cycleCount';

export function isCycleCountOpen(status: CycleCountStatus): boolean {
  return status === CycleCountStatus.Open;
}

export function countedLineCount(lines: CycleCountLine[]): number {
  return lines.filter((line) => line.countedQuantity !== null).length;
}

/**
 * Approval needs every line counted first - the API answers CYCLE_COUNT_INCOMPLETE
 * otherwise, so the action is only offered once nothing is left uncounted.
 */
export function canApproveCycleCount(status: CycleCountStatus, lines: CycleCountLine[]): boolean {
  return isCycleCountOpen(status) && countedLineCount(lines) === lines.length;
}
