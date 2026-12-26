'use strict';

import { expect } from 'chai';
import { spawnSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { electronicFormatIBAN, isValidIBAN } from 'ibantools';

describe('IBANTools package entrypoints', function() {
  it('resolves named ESM exports from package root', function() {
    expect(electronicFormatIBAN('nl91 abna 0417 1643 00')).to.equal('NL91ABNA0417164300');
    expect(isValidIBAN('NL91ABNA0417164300')).to.equal(true);
  });

  it('keeps CommonJS require working from package root', function() {
    const cjs = createRequire(import.meta.url)('ibantools');

    expect(cjs.electronicFormatIBAN('nl91-abna-0417-1643-00')).to.equal('NL91ABNA0417164300');
    expect(cjs.isValidIBAN('NL91ABNA0417164300')).to.equal(true);
  });

  it('resolves package types for ESM and CommonJS consumers', function() {
    // Spawning the TypeScript compiler is slower under c8 instrumentation.
    this.timeout(10000);
    const tsc = fileURLToPath(new URL('../node_modules/typescript/bin/tsc', import.meta.url));
    const tsconfig = fileURLToPath(new URL('./fixtures/package-entrypoints/tsconfig.json', import.meta.url));
    const result = spawnSync(process.execPath, [tsc, '-p', tsconfig, '--noEmit'], { encoding: 'utf8' });
    const errorMessage = [result.stdout, result.stderr, result.error && result.error.message]
      .filter(Boolean)
      .join('\n');

    expect(result.status, errorMessage).to.equal(0);
  });
});
