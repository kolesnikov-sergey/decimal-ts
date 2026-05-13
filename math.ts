import { Decimal } from './Decimal.js';

const MINUS_ONE = new Decimal(-1n, 0);

export function abc(value: Decimal) {
  return value.lessThan(Decimal.ZERO) ? value.mul(MINUS_ONE) : value;
}

export function pow(value: Decimal, exp: Decimal) {
  if (exp.scale > 0) {
    throw Error('integer exponent is only supported')
  }

  return new Decimal(
    value.unscaledValue ** exp.unscaledValue,
    value.scale * Number(exp.unscaledValue),
  )
}