// Tests for sum(), average() and max() from src/math/statisticsUtils.js
// RunLog uses them for weekly kilometres, average pace and the longest run.
import { expect } from 'chai';
import { sum, average, max } from '../src/math/statisticsUtils.js';

describe('statisticsUtils: sum(arr)', () => {
  it('adds up a week of runs: [5, 8, 10] = 23 km', () => {
    expect(sum([5, 8, 10])).to.equal(23);
  });

  it('adds decimal distances', () => {
    expect(sum([5.5, 4.25, 10.1])).to.be.closeTo(19.85, 0.0001);
  });

  it('returns the value itself for a single run', () => {
    expect(sum([7])).to.equal(7);
  });

  it('handles zeros and negative numbers', () => {
    expect(sum([0, 0, 0])).to.equal(0);
    expect(sum([10, -4])).to.equal(6);
  });

  it('does not change the original array', () => {
    const runs = [3, 4, 5];
    sum(runs);
    expect(runs).to.deep.equal([3, 4, 5]);
  });

  it('returns 0 for an empty week with no runs', () => {
    expect(sum([])).to.equal(0);
  });
});

describe('statisticsUtils: average(arr)', () => {
  it('calculates the average of a week: [5, 10, 15] = 10', () => {
    expect(average([5, 10, 15])).to.equal(10);
  });

  it('returns a decimal average: [5, 6] = 5.5', () => {
    expect(average([5, 6])).to.equal(5.5);
  });

  it('returns the value itself for a single run', () => {
    expect(average([8])).to.equal(8);
  });

  it('calculates average pace from decimal values', () => {
    expect(average([5.2, 5.4, 5.6])).to.be.closeTo(5.4, 0.0001);
  });

  it('works with negative numbers', () => {
    expect(average([-4, 4, 6])).to.be.closeTo(2, 0.0001);
  });
});

describe('statisticsUtils: max(arr)', () => {
  it('finds the longest run: [5, 21.1, 10] = 21.1', () => {
    expect(max([5, 21.1, 10])).to.equal(21.1);
  });

  it('finds the maximum when it is the first or last value', () => {
    expect(max([30, 5, 10])).to.equal(30);
    expect(max([5, 10, 30])).to.equal(30);
  });

  it('returns the value itself for a single run', () => {
    expect(max([12])).to.equal(12);
  });

  it('works when several runs have the same distance', () => {
    expect(max([10, 10, 10])).to.equal(10);
  });

  it('works with negative numbers', () => {
    expect(max([-5, -2, -9])).to.equal(-2);
  });

  it('does not change the original array', () => {
    const runs = [3, 9, 5];
    max(runs);
    expect(runs).to.deep.equal([3, 9, 5]);
  });
});
