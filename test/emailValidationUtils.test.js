// Tests for isEmail() from src/validation/emailValidationUtils.js
// RunLog uses isEmail() at sign-up, so only real-looking email addresses are accepted.
import { expect } from 'chai';
import { isEmail } from '../src/validation/emailValidationUtils.js';

describe('emailValidationUtils: isEmail(str)', () => {
  describe('valid email addresses return true', () => {
    it('accepts a simple address: runner@example.com', () => {
      expect(isEmail('runner@example.com')).to.equal(true);
    });

    it('accepts dots in the name: anna.virtanen@lab.fi', () => {
      expect(isEmail('anna.virtanen@lab.fi')).to.equal(true);
    });

    it('accepts numbers and a plus sign: runner+2026@mail.com', () => {
      expect(isEmail('runner+2026@mail.com')).to.equal(true);
    });

    it('accepts a subdomain: student@edu.lab.fi', () => {
      expect(isEmail('student@edu.lab.fi')).to.equal(true);
    });
  });

  describe('invalid email addresses return false', () => {
    it('rejects an empty string', () => {
      expect(isEmail('')).to.equal(false);
    });

    it('rejects text without @', () => {
      expect(isEmail('runnerexample.com')).to.equal(false);
    });

    it('rejects an address without a name before @', () => {
      expect(isEmail('@example.com')).to.equal(false);
    });

    it('rejects an address without a domain after @', () => {
      expect(isEmail('runner@')).to.equal(false);
    });

    it('rejects a domain without a dot: runner@example', () => {
      expect(isEmail('runner@example')).to.equal(false);
    });

    it('rejects two @ symbols', () => {
      expect(isEmail('runner@@example.com')).to.equal(false);
    });

    it('rejects spaces inside the address', () => {
      expect(isEmail('run ner@example.com')).to.equal(false);
    });

    it('rejects an address that is only "@"', () => {
      expect(isEmail('@')).to.equal(false);
    });
  });
});
