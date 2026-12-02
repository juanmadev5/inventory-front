import { describe, expect, it } from 'vitest';
import { SalesOrderStatus } from '../types/salesOrder';
import {
  canCancelSalesOrder,
  canConfirmSalesOrder,
  canEditSalesOrder,
  canShipSalesOrder,
} from './salesOrderRules';

const ALL_STATUSES = Object.values(SalesOrderStatus);

function statusesAllowedBy(rule: (status: SalesOrderStatus) => boolean) {
  return ALL_STATUSES.filter(rule);
}

describe('sales order state machine', () => {
  describe('given every status', () => {
    describe('when checking which allow editing and confirming', () => {
      it('then only DRAFT does', () => {
        // When / Then
        expect(statusesAllowedBy(canEditSalesOrder)).toEqual([SalesOrderStatus.Draft]);
        expect(statusesAllowedBy(canConfirmSalesOrder)).toEqual([SalesOrderStatus.Draft]);
      });
    });

    describe('when checking which allow cancelling', () => {
      it('then DRAFT and CONFIRMED do, never a finished order', () => {
        // When
        const result = statusesAllowedBy(canCancelSalesOrder);

        // Then
        expect(result).toEqual([SalesOrderStatus.Draft, SalesOrderStatus.Confirmed]);
      });
    });

    describe('when checking which allow shipping', () => {
      it('then only CONFIRMED does, since only a confirmed order has stock reserved', () => {
        // When
        const result = statusesAllowedBy(canShipSalesOrder);

        // Then
        expect(result).toEqual([SalesOrderStatus.Confirmed]);
      });
    });
  });
});
