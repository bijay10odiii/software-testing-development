// Tests for roundTo() from src/math/roundingUtils.js
// RunLog uses roundTo() to show pace and distance with a fixed number of decimals.
import { expect } from 'chai';
import { roundTo } from '../src/math/roundingUtils.js';

describe('roundingUtils: roundTo(n, decimals)', () => {
  describe('normal RunLog values', () => {
    it('rounds pace to 2 decimals: 5.4321 -> 5.43', () => {
      expect(roundTo(5.4321, 2)).to.equal(5.43);
    });

    it('rounds up when the next digit is 5 or more: 5.436 -> 5.44', () => {
      expect(roundTo(5.436, 2)).to.equal(5.44);
    });

    it('rounds distance to 1 decimal: 10.06 -> 10.1', () => {
      expect(roundTo(10.06, 1)).to.equal(10.1);
    });

    it('rounds to a whole number when decimals is 0: 4.6 -> 5', () => {
      expect(roundTo(4.6, 0)).to.equal(5);
    });

    it('keeps a number that already has fewer decimals unchanged', () => {
      expect(roundTo(5.4, 2)).to.equal(5.4);
      expect(roundTo(12, 2)).to.equal(12);
    });
  });

  describe('edge cases', () => {
    it('returns 0 for 0', () => {
      expect(roundTo(0, 2)).to.equal(0);
    });

    it('rounds negative numbers', () => {
      expect(roundTo(-5.4321, 2)).to.equal(-5.43);
    });

    it('rounds a half value up: 2.5 -> 3', () => {
      expect(roundTo(2.5, 0)).to.equal(3);
    });

    it('rounds 1.005 to 2 decimals as 1.01 (floating-point edge case)', () => {
      expect(roundTo(1.005, 2)).to.equal(1.01);
    });

    it('rounds a very small number to 0', () => {
      expect(roundTo(0.0001, 2)).to.equal(0);
    });
  });
});
