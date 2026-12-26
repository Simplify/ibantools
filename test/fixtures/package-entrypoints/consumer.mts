import { electronicFormatIBAN, isValidIBAN } from 'ibantools';

const iban: string | null = electronicFormatIBAN('NL91 ABNA 0417 1643 00');
const valid: boolean = isValidIBAN('NL91ABNA0417164300');

export { iban, valid };
