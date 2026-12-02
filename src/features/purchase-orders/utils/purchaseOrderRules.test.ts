import { describe, expect, it } from 'vitest';
import { PurchaseOrderStatus } from '../types/purchaseOrder';
import {
  canCancelPurchaseOrder,
  canEditPurchaseOrder,
  canPlacePurchaseOrder,
  canReceivePurchaseOrder,
} from './purchaseOrderRules';

const ALL_STATUSES = Object.values(PurchaseOrderStatus);

function statusesAllowedBy(rule: (status: PurchaseOrderStatus) => boolean) {
  return ALL_STATUSES.filter(rule);
}

describe('purchase order state machine', () => {
  describe('given every status', () => {
    describe('when checking which allow editing and placing', () => {
      it('then only DRAFT does', () => {
        // When / Then
        expect(statusesAllowedBy(canEditPurchaseOrder)).toEqual([PurchaseOrderStatus.Draft]);
        expect(statusesAllowedBy(canPlacePurchaseOrder)).toEqual([PurchaseOrderStatus.Draft]);
      });
    });

    describe('when checking which allow cancelling', () => {
      it('then DRAFT and ORDERED do, never a finished order', () => {
        // When
        const result = statusesAllowedBy(canCancelPurchaseOrder);

        // Then
        expect(result).toEqual([PurchaseOrderStatus.Draft, PurchaseOrderStatus.Ordered]);
      });
    });

    describe('when checking which allow receiving', () => {
      it('then only ORDERED does', () => {
        // When
        const result = statusesAllowedBy(canReceivePurchaseOrder);

        // Then
        expect(result).toEqual([PurchaseOrderStatus.Ordered]);
      });
    });
  });
});
