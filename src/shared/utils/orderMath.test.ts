import { describe, expect, it } from 'vitest';
import { lineSubtotal, linesTotal, remainingQuantity } from './orderMath';

describe('lineSubtotal', () => {
  describe('given a decimal unit amount', () => {
    describe('when multiplying by the quantity', () => {
      it('then there is no floating-point drift', () => {
        // Given
        const quantity = 3;
        const unitAmount = 0.1;

        // When
        const result = lineSubtotal(quantity, unitAmount);

        // Then
        expect(result).toBe(0.3);
      });
    });
  });
});

describe('linesTotal', () => {
  describe('given several lines', () => {
    describe('when totalling them', () => {
      it('then it sums each quantity times its unit amount', () => {
        // Given
        const lines = [
          { quantity: 2, unitAmount: 10.25 },
          { quantity: 3, unitAmount: 0.1 },
        ];

        // When
        const result = linesTotal(lines);

        // Then
        expect(result).toBe(20.8);
      });
    });
  });

  describe('given no lines', () => {
    describe('when totalling them', () => {
      it('then the total is zero', () => {
        // When
        const result = linesTotal([]);

        // Then
        expect(result).toBe(0);
      });
    });
  });
});

describe('remainingQuantity', () => {
  describe('given a partially fulfilled line', () => {
    describe('when computing what is left', () => {
      it('then it is ordered minus fulfilled', () => {
        // When
        const result = remainingQuantity(10, 4);

        // Then
        expect(result).toBe(6);
      });
    });
  });

  describe('given a fully fulfilled line', () => {
    describe('when computing what is left', () => {
      it('then nothing is left, never a negative quantity', () => {
        // When
        const result = remainingQuantity(10, 10);

        // Then
        expect(result).toBe(0);
      });
    });
  });
});
