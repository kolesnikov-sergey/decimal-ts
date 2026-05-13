import test from 'node:test';
import { throws, strictEqual } from 'node:assert/strict';
import { Decimal } from './Decimal.ts';

const errorCases: string[] = ['', 'NaN', 'Infinity', '-Infinity', 'abc'];

for (const value of errorCases) {
  test(`should throw exception for string ${value}`, () => {
    throws(
      () => Decimal.fromString(value),
    );
  });
}

const stringTestCases: [string, bigint, number][] = [
  ['0', 0n, 0],
  ['-0', 0n, 0],
  ['123', 123n, 0],
  ['-123', -123n, 0],
  ['123.123', 123123n, 3],
  ['-123.123', -123123n, 3],
  ['99007199254740991', 99007199254740991n, 0], // concat 9 and MAX_SAFE_INTEGER + 9
  ['-99007199254740991', -99007199254740991n, 0], // concat 9 and MAX_SAFE_INTEGER
];

for (const [value, unscaled, scale] of stringTestCases) {
  test(`should return decimal for string ${value}`, () => {
    const res = Decimal.fromString(value);
    strictEqual(res.unscaledValue, unscaled);
    strictEqual(res.scale, scale);
  });
}

const compareCases: [string, string, number][] = [
  ['0', '0', 0],
  ['0', '1', -1],
  ['0', '-1', 1],
  ['0', '1.1', -1],
  ['0', '-1.1', 1],
  ['1.1', '1.22', -1],
  ['1.11', '1.2', -1],
];

for (const [a, b, excepted] of compareCases) {
  const aDecimal = Decimal.fromString(a);
  const bDecimal = Decimal.fromString(b);

  test(`should be ${a} equal ${b}`, () => {
    const res = aDecimal.equal(bDecimal);
    strictEqual(res, excepted === 0);
  });

  test(`should be ${a} greater ${b}`, () => {
    const res = aDecimal.greaterThan(bDecimal);
    strictEqual(res, excepted === 1);
  });
}

const addCases: [string, string, string][] = [
  ['0', '0', '0'],
  ['0', '1', '1'],
  ['0', '1.1', '1.1'],
  ['1.1', '1.2', '2.3'],
  ['1.1', '1.22', '2.32'],
];

for (const [a, b, excepted] of addCases) {
  test(`should return sum of ${a} and ${b}`, () => {
    const res = Decimal.fromString(a).add(Decimal.fromString(b));
    strictEqual(res.toString(), excepted);
  });
}