import { describe, expect, it } from 'vitest';
import { CycleCountStatus, type CycleCountLine } from '../types/cycleCount';
import { canApproveCycleCount, countedLineCount } from './cycleCountRules';

function line(countedQuantity: number | null): CycleCountLine {
  return { id: crypto.randomUUID(), productId: crypto.randomUUID(), countedQuantity };
}

describe('canApproveCycleCount', () => {
  describe('given an OPEN count with every line counted', () => {
    describe('when checking whether it can be approved', () => {
      it('then it can, including a line counted as zero', () => {
        // Given
        const lines = [line(4), line(0)];

        // When
        const result = canApproveCycleCount(CycleCountStatus.Open, lines);

        // Then
        expect(result).toBe(true);
      });
    });
  });

  describe('given an OPEN count with an uncounted line', () => {
    describe('when checking whether it can be approved', () => {
      it('then it cannot', () => {
        // Given
        const lines = [line(4), line(null)];

        // When
        const result = canApproveCycleCount(CycleCountStatus.Open, lines);

        // Then
        expect(result).toBe(false);
      });
    });
  });

  describe('given an already APPROVED count', () => {
    describe('when checking whether it can be approved again', () => {
      it('then it cannot', () => {
        // Given
        const lines = [line(4)];

        // When
        const result = canApproveCycleCount(CycleCountStatus.Approved, lines);

        // Then
        expect(result).toBe(false);
      });
    });
  });
});

describe('countedLineCount', () => {
  describe('given lines counted as zero and not yet counted', () => {
    describe('when counting the recorded ones', () => {
      it('then zero counts as recorded and null does not', () => {
        // When
        const result = countedLineCount([line(0), line(null), line(7)]);

        // Then
        expect(result).toBe(2);
      });
    });
  });
});
