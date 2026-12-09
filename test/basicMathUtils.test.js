// Tests for divide() from src/math/basicMathUtils.js
// RunLog uses divide() to calculate pace: minutes ÷ kilometres = minutes per km.
import { expect } from 'chai';
import { divide } from '../src/math/basicMathUtils.js';

describe('basicMathUtils: divide(a, b)', () => {
  describe('normal RunLog values', () => {
    it('calculates pace: 30 minutes over 5 km = 6 min/km', () => {
      expect(divide(30, 5)).to.equal(6);
    });

    it('returns a decimal result: 27 minutes over 5 km = 5.4 min/km', () => {
      expect(divide(27, 5)).to.equal(5.4);
    });

    it('works for a marathon: 210 minutes over 42.195 km', () => {
      expect(divide(210, 42.195)).to.be.closeTo(4.977, 0.001);
    });

    it('returns 1 when dividing a number by itself', () => {
      expect(divide(7, 7)).to.equal(1);
    });

    it('gives a different result when the order of the numbers changes', () => {
      expect(divide(10, 2)).to.equal(5);
      expect(divide(2, 10)).to.equal(0.2);
    });
  });

  describe('edge cases', () => {
    it('returns 0 when the dividend is 0', () => {
      expect(divide(0, 5)).to.equal(0);
    });

    it('returns a negative result when one number is negative', () => {
      expect(divide(-10, 2)).to.equal(-5);
      expect(divide(10, -2)).to.equal(-5);
    });

    it('returns a positive result when both numbers are negative', () => {
      expect(divide(-10, -2)).to.equal(5);
    });

    it('divides by a value smaller than 1 (a short 0.5 km run)', () => {
      expect(divide(3, 0.5)).to.equal(6);
    });

    it('returns Infinity when dividing by 0 (JavaScript standard behaviour)', () => {
      expect(divide(5, 0)).to.equal(Infinity);
    });
  });
});
