import { describe, expect, it } from 'vitest';
import { calculateQuantityAvailable } from './calculateQuantityAvailable';

describe('calculateQuantityAvailable', () => {
  describe('given stock with some quantity reserved', () => {
    describe('when calculating the available quantity', () => {
      it('then it subtracts the reserved quantity from the on-hand quantity', () => {
        // Given
        const quantityOnHand = 100;
        const quantityReserved = 30;

        // When
        const result = calculateQuantityAvailable(quantityOnHand, quantityReserved);

        // Then
        expect(result).toBe(70);
      });
    });
  });

  describe('given stock with nothing reserved', () => {
    describe('when calculating the available quantity', () => {
      it('then it equals the on-hand quantity', () => {
        // Given
        const quantityOnHand = 50;
        const quantityReserved = 0;

        // When
        const result = calculateQuantityAvailable(quantityOnHand, quantityReserved);

        // Then
        expect(result).toBe(50);
      });
    });
  });
});
