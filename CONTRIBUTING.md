# How to contribute

:+1: First off, thanks for taking the time to contribute!

This project adheres to the Contributor Covenant [code of conduct](.github/CODE_OF_CONDUCT.md).
By participating, you are expected to uphold this code.

* Clone this repo, install the Node.js version with mise (`mise install`), and run `npm install`.
* Write tests for your changes in `test/ibantools_test.js`.
* Do not write more tests in `karma/ibantoolsSpec.js` unless module have problem with loading using AMD.
* Write what you did in `ChangeLog` file.
* Before making pull requests run `npm run all`.
* Make sure that test coverage stays at 100%.
* Try not to make pull requests with changes in `dist`, `jsnext` or `build` directories.

## Updating country data

Country specifications are maintained manually from the [SWIFT IBAN Registry](https://www.swift.com/standards/data-standards/iban-international-bank-account-number), currently **Release 103 (September 2026)**. When a new release is published, update the definitions in `src/ibantools.ts`, the registry examples fixture, and the related tests.
