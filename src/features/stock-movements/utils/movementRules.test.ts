import { describe, expect, it } from 'vitest';
import { Role } from '../../../shared/types/role';
import { StockMovementType } from '../types/stockMovement';
import { requiredRoleForMovementType, signedQuantity } from './movementRules';

describe('requiredRoleForMovementType', () => {
  describe('given a bare adjustment type', () => {
    describe('when resolving the role it needs', () => {
      it('then it requires ADMIN', () => {
        // Given
        const adjustmentTypes = [
          StockMovementType.AdjustmentIncrease,
          StockMovementType.AdjustmentDecrease,
        ];

        // When
        const requiredRoles = adjustmentTypes.map(requiredRoleForMovementType);

        // Then
        expect(requiredRoles).toEqual([Role.Admin, Role.Admin]);
      });
    });
  });

  describe('given a receipt or shipment', () => {
    describe('when resolving the role it needs', () => {
      it('then STAFF is enough', () => {
        // Given
        const flowTypes = [StockMovementType.Receipt, StockMovementType.Shipment];

        // When
        const requiredRoles = flowTypes.map(requiredRoleForMovementType);

        // Then
        expect(requiredRoles).toEqual([Role.Staff, Role.Staff]);
      });
    });
  });
});

describe('signedQuantity', () => {
  describe('given an inbound movement', () => {
    describe('when signing its quantity', () => {
      it('then the quantity is positive', () => {
        // Given
        const quantity = 5;

        // When
        const result = signedQuantity(StockMovementType.TransferIn, quantity);

        // Then
        expect(result).toBe(5);
      });
    });
  });

  describe('given an outbound movement', () => {
    describe('when signing its quantity', () => {
      it('then the quantity is negative', () => {
        // Given
        const quantity = 5;

        // When
        const result = signedQuantity(StockMovementType.AdjustmentDecrease, quantity);

        // Then
        expect(result).toBe(-5);
      });
    });
  });
});
