// Tests for secondsToMinutes() from src/conversion/timeConversionUtils.js
// RunLog stores run duration in seconds and shows it to the user in minutes.
import { expect } from 'chai';
import { secondsToMinutes } from '../src/conversion/timeConversionUtils.js';

describe('timeConversionUtils: secondsToMinutes(seconds)', () => {
  describe('normal RunLog values', () => {
    it('converts 60 seconds to 1 minute', () => {
      expect(secondsToMinutes(60)).to.equal(1);
    });

    it('converts a 30-minute run: 1800 s = 30 min', () => {
      expect(secondsToMinutes(1800)).to.equal(30);
    });

    it('returns decimals for partial minutes: 90 s = 1.5 min', () => {
      expect(secondsToMinutes(90)).to.equal(1.5);
    });

    it('converts a long run: 2 h 30 min = 9000 s = 150 min', () => {
      expect(secondsToMinutes(9000)).to.equal(150);
    });
  });

  describe('edge cases', () => {
    it('returns 0 for 0 seconds', () => {
      expect(secondsToMinutes(0)).to.equal(0);
    });

    it('converts less than one minute: 30 s = 0.5 min', () => {
      expect(secondsToMinutes(30)).to.equal(0.5);
    });

    it('converts 1 second to about 0.0167 minutes', () => {
      expect(secondsToMinutes(1)).to.be.closeTo(0.01667, 0.0001);
    });

    it('converts decimal seconds: 75.6 s = 1.26 min', () => {
      expect(secondsToMinutes(75.6)).to.be.closeTo(1.26, 0.0001);
    });

    it('keeps the sign for negative values', () => {
      expect(secondsToMinutes(-120)).to.equal(-2);
    });
  });
});
