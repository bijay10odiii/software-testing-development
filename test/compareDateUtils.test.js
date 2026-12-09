// Tests for isBefore() and differenceInDays() from src/dates/compareDateUtils.js
// RunLog uses isBefore() to block runs dated in the future,
// and differenceInDays() to count running streaks and days since the last run.
// Dates are created in UTC so the tests give the same result in every time zone.
import { expect } from 'chai';
import { isBefore, differenceInDays } from '../src/dates/compareDateUtils.js';

describe('compareDateUtils: isBefore(date1, date2)', () => {
  it('returns true when the first date is earlier', () => {
    const run = new Date(Date.UTC(2026, 11, 1));   // 1 Dec 2026
    const today = new Date(Date.UTC(2026, 11, 9)); // 9 Dec 2026
    expect(isBefore(run, today)).to.equal(true);
  });

  it('returns false when the first date is later (a run in the future)', () => {
    const run = new Date(Date.UTC(2026, 11, 20));
    const today = new Date(Date.UTC(2026, 11, 9));
    expect(isBefore(run, today)).to.equal(false);
  });

  it('returns false when both dates are exactly the same moment', () => {
    const a = new Date(Date.UTC(2026, 11, 9, 12, 0, 0));
    const b = new Date(Date.UTC(2026, 11, 9, 12, 0, 0));
    expect(isBefore(a, b)).to.equal(false);
  });

  it('compares times on the same day: 08:00 is before 18:00', () => {
    const morning = new Date(Date.UTC(2026, 11, 9, 8, 0));
    const evening = new Date(Date.UTC(2026, 11, 9, 18, 0));
    expect(isBefore(morning, evening)).to.equal(true);
    expect(isBefore(evening, morning)).to.equal(false);
  });

  it('notices a difference of one millisecond', () => {
    const a = new Date(Date.UTC(2026, 11, 9, 12, 0, 0, 0));
    const b = new Date(Date.UTC(2026, 11, 9, 12, 0, 0, 1));
    expect(isBefore(a, b)).to.equal(true);
  });

  it('works across a year change: 31 Dec 2025 is before 1 Jan 2026', () => {
    const newYearsEve = new Date(Date.UTC(2025, 11, 31));
    const newYear = new Date(Date.UTC(2026, 0, 1));
    expect(isBefore(newYearsEve, newYear)).to.equal(true);
  });
});

describe('compareDateUtils: differenceInDays(date1, date2)', () => {
  it('returns 0 for the same date', () => {
    const d = new Date(Date.UTC(2026, 11, 9));
    expect(differenceInDays(d, d)).to.equal(0);
  });

  it('returns 1 for consecutive days (a 2-day streak)', () => {
    const today = new Date(Date.UTC(2026, 11, 9));
    const yesterday = new Date(Date.UTC(2026, 11, 8));
    expect(differenceInDays(today, yesterday)).to.equal(1);
  });

  it('returns 7 for one week', () => {
    const later = new Date(Date.UTC(2026, 11, 15));
    const earlier = new Date(Date.UTC(2026, 11, 8));
    expect(differenceInDays(later, earlier)).to.equal(7);
  });

  it('returns a negative number when the first date is earlier', () => {
    const earlier = new Date(Date.UTC(2026, 11, 8));
    const later = new Date(Date.UTC(2026, 11, 15));
    expect(differenceInDays(earlier, later)).to.equal(-7);
  });

  it('counts across a month change: 28 Nov -> 2 Dec = 4 days', () => {
    const a = new Date(Date.UTC(2026, 11, 2));
    const b = new Date(Date.UTC(2026, 10, 28));
    expect(differenceInDays(a, b)).to.equal(4);
  });

  it('counts a leap day: 28 Feb 2028 -> 1 Mar 2028 = 2 days', () => {
    const a = new Date(Date.UTC(2028, 2, 1));
    const b = new Date(Date.UTC(2028, 1, 28));
    expect(differenceInDays(a, b)).to.equal(2);
  });

  it('counts a whole year: 2026 has 365 days', () => {
    const a = new Date(Date.UTC(2027, 0, 1));
    const b = new Date(Date.UTC(2026, 0, 1));
    expect(differenceInDays(a, b)).to.equal(365);
  });

  it('returns half a day for 12 hours', () => {
    const a = new Date(Date.UTC(2026, 11, 9, 12, 0));
    const b = new Date(Date.UTC(2026, 11, 9, 0, 0));
    expect(differenceInDays(a, b)).to.equal(0.5);
  });
});
