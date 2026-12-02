import { describe, expect, it } from 'vitest';
import { diffSnapshots } from './diffSnapshots';

describe('diffSnapshots', () => {
  describe('given an UPDATED entry where only one field changed', () => {
    describe('when diffing the snapshots', () => {
      it('then only that field is reported', () => {
        // Given
        const before = { name: 'Cables', active: true, tags: ['a'] };
        const after = { name: 'Cables USB', active: true, tags: ['a'] };

        // When
        const result = diffSnapshots(before, after);

        // Then
        expect(result).toEqual([{ field: 'name', before: 'Cables', after: 'Cables USB' }]);
      });
    });
  });

  describe('given a CREATED entry with no previous snapshot', () => {
    describe('when diffing the snapshots', () => {
      it('then every field is reported as new', () => {
        // Given
        const after = { name: 'Cables', active: true };

        // When
        const result = diffSnapshots(null, after);

        // Then
        expect(result).toEqual([
          { field: 'active', before: undefined, after: true },
          { field: 'name', before: undefined, after: 'Cables' },
        ]);
      });
    });
  });

  describe('given a nested value with equal content', () => {
    describe('when diffing the snapshots', () => {
      it('then it is not reported, since it compares by content', () => {
        // Given
        const before = { lines: [{ quantity: 1 }] };
        const after = { lines: [{ quantity: 1 }] };

        // When
        const result = diffSnapshots(before, after);

        // Then
        expect(result).toEqual([]);
      });
    });
  });
});
