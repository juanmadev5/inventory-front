import { describe, expect, it } from 'vitest';
import { NETWORK_ERROR_CODE, UNKNOWN_ERROR_CODE } from './AppError';
import { toAppError } from './toAppError';

function buildFakeAxiosError(response: unknown) {
  return { isAxiosError: true, message: 'Request failed', response };
}

describe('toAppError', () => {
  describe('given a backend ProblemDetail error response', () => {
    describe('when normalizing it', () => {
      it('then it maps the code, detail, status, and correlation id', () => {
        // Given
        const axiosError = buildFakeAxiosError({
          status: 409,
          headers: { 'x-correlation-id': 'corr-123' },
          data: { code: 'CATEGORY_NAME_ALREADY_EXISTS', detail: 'Ya existe una categoría con ese nombre.' },
        });

        // When
        const result = toAppError(axiosError);

        // Then
        expect(result).toEqual({
          code: 'CATEGORY_NAME_ALREADY_EXISTS',
          message: 'Ya existe una categoría con ese nombre.',
          status: 409,
          correlationId: 'corr-123',
          fieldErrors: undefined,
        });
      });
    });
  });

  describe('given a network error with no response', () => {
    describe('when normalizing it', () => {
      it('then it maps to a NETWORK_ERROR with status 0', () => {
        // Given
        const axiosError = buildFakeAxiosError(undefined);

        // When
        const result = toAppError(axiosError);

        // Then
        expect(result.code).toBe(NETWORK_ERROR_CODE);
        expect(result.status).toBe(0);
      });
    });
  });

  describe('given something that is not an Axios error', () => {
    describe('when normalizing it', () => {
      it('then it falls back to an UNKNOWN_ERROR carrying the original message', () => {
        // Given
        const error = new Error('boom');

        // When
        const result = toAppError(error);

        // Then
        expect(result.code).toBe(UNKNOWN_ERROR_CODE);
        expect(result.message).toBe('boom');
      });
    });
  });
});
