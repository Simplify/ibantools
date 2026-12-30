'use strict';

import { expect } from 'chai';
import { readFileSync } from 'node:fs';
import {
  composeIBAN,
  countrySpecs,
  extractIBAN,
  isValidBBAN,
  isValidIBAN,
  validateIBAN,
} from '../jsnext/ibantools.js';

// SWIFT IBAN Registry Release 103 (September 2026).
const registryExamples = JSON.parse(
  readFileSync(new URL('./fixtures/iban-registry-r103.json', import.meta.url), 'utf8'),
);

describe('IBAN Registry r103 country examples', function() {
  for (const entry of registryExamples) {
    it(`validates, extracts, and composes ${entry.code}`, function() {
      const { code, example, bankIdentifier, branchIdentifier, accountNumber } = entry;

      expect(isValidIBAN(example)).to.equal(true);
      expect(validateIBAN(example)).to.deep.equal({ valid: true, errorCodes: [] });
      expect(isValidBBAN(example.slice(4), code)).to.equal(true);
      expect(composeIBAN({ countryCode: code, bban: example.slice(4) })).to.equal(example);

      const extracted = extractIBAN(example);
      expect(extracted.valid).to.equal(true);
      expect(extracted.iban).to.equal(example);
      expect(extracted.bban).to.equal(example.slice(4));
      expect(extracted.countryCode).to.equal(code);
      expect(extracted.bankIdentifier).to.equal(bankIdentifier ?? undefined);
      expect(extracted.branchIdentifier).to.equal(branchIdentifier ?? undefined);
      expect(extracted.accountNumber).to.equal(accountNumber);
    });
  }
});

describe('Country-specific BBAN validators', function() {
  for (const [code, spec] of Object.entries(countrySpecs)) {
    if (typeof spec.bban_validation_func !== 'function') continue;

    it(`rejects an invalid checksum for ${code}`, function() {
      const example = registryExamples.find((entry) => entry.code === code);
      const bban = example.example.slice(4);
      const pattern = new RegExp(spec.bban_regexp);
      let invalidBban;

      for (let index = 0; index < bban.length && invalidBban === undefined; index++) {
        const digit = Number(bban[index]);
        if (Number.isNaN(digit)) continue;

        const candidate = `${bban.slice(0, index)}${(digit + 1) % 10}${bban.slice(index + 1)}`;
        if (pattern.test(candidate) && !isValidBBAN(candidate, code)) invalidBban = candidate;
      }

      expect(invalidBban, `no invalid candidate found for ${code}`).to.be.a('string');
      expect(composeIBAN({ countryCode: code, bban: invalidBban })).to.equal(null);
    });
  }
});
