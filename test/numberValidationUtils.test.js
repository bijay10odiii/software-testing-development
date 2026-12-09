// Tests for inRange() from src/validation/numberValidationUtils.js
// RunLog uses inRange() to reject impossible inputs, for example a run of
// more than 300 km or a negative distance. The range is inclusive.
import { expect } from 'chai';
import { inRange } from '../src/validation/numberValidationUtils.js';

describe('numberValidationUtils: inRange(value, min, max)', () => {
  describe('values inside the range return true', () => {
    it('accepts a normal 10 km run in the range 0–300', () => {
      expect(inRange(10, 0, 300)).to.equal(true);
    });

    it('accepts a decimal value: 42.195 km', () => {
      expect(inRange(42.195, 0, 300)).to.equal(true);
    });

    it('accepts the lower limit itself (inclusive)', () => {
      expect(inRange(0, 0, 300)).to.equal(true);
    });

    it('accepts the upper limit itself (inclusive)', () => {
      expect(inRange(300, 0, 300)).to.equal(true);
    });

    it('accepts a value when min and max are the same', () => {
      expect(inRange(5, 5, 5)).to.equal(true);
    });

    it('works with negative ranges: -5 is in -10…0', () => {
      expect(inRange(-5, -10, 0)).to.equal(true);
    });
  });

  describe('values outside the range return false', () => {
    it('rejects a negative distance', () => {
      expect(inRange(-1, 0, 300)).to.equal(false);
    });

    it('rejects an impossible distance: 900 km', () => {
      expect(inRange(900, 0, 300)).to.equal(false);
    });

    it('rejects a value just above the upper limit', () => {
      expect(inRange(300.01, 0, 300)).to.equal(false);
    });

    it('rejects a value just below the lower limit', () => {
      expect(inRange(-0.01, 0, 300)).to.equal(false);
    });

    it('rejects NaN (for example a failed number input)', () => {
      expect(inRange(NaN, 0, 300)).to.equal(false);
    });
  });
});
