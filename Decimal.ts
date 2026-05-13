export class Decimal {
  static ZERO = new Decimal(0n, 0);

  #unscaledValue: bigint;
  #scale: number;

  constructor(value: bigint, scale: number) {
    if (!Number.isInteger(scale)) {
      throw Error('scale must be integer');
    }
    if (scale! < 0) {
      throw Error('scale must be greater than or equal 0');
    }
    this.#unscaledValue = value;
    this.#scale = scale!;

    this.#truncScale();
  }

  static fromString(value: string) {
    if (value === '') {
      throw Error();
    }
    const decimalPointIndex = value.indexOf('.');

    const scale = decimalPointIndex === - 1 ? 0 : value.length - 1 - decimalPointIndex;
    const unscaledValue = decimalPointIndex === -1 ? BigInt(value) : BigInt(value.replace('.', ''));

    return new Decimal(unscaledValue, scale);
  }

  get unscaledValue() {
    return this.#unscaledValue;
  }

  get scale() {
    return this.#scale;
  }

  compare(value: Decimal): 0 | 1 | -1 {
    const [v1, v2] = this.#unifyScale(value);

    if (v1 === v2) {
      return 0;
    }

    return v1 > v2 ? 1 : -1;
  }

  equal(value: Decimal) {
    // faster than compare
    return this.#scale === value.#scale && this.#unscaledValue === value.#unscaledValue;
  }

  greaterThan(value: Decimal) {
    return this.compare(value) === 1;
  }

  greaterThanOrEqualTo(value: Decimal) {
    const res = this.compare(value)
    return res !== -1;
  }

  lessThan(value: Decimal) {
    return this.compare(value) === -1;
  }

  lessThanOrEqualTo(value: Decimal) {
    const res = this.compare(value)
    return res !== 1;
  }
  
  add(value: Decimal) {
    const [v1, v2, scale] = this.#unifyScale(value);
    return new Decimal(v1 + v2, scale);
  }

  minus(value: Decimal) {
    const [v1, v2, scale] = this.#unifyScale(value);
    return new Decimal(v1 - v2, scale);
  }

  mul(val: Decimal) {
    return new Decimal(
      this.#unscaledValue * val.unscaledValue,
      this.#scale + val.#scale,
    )
  }

  toString() {
    const val = this.#unscaledValue.toString();
    if (this.#scale === 0) {
      return val;
    }

    const significantPart = val.length <= this.#scale
      ? '0'
      : val.slice(0, val.length - this.#scale);
    const decimalPart = val.slice(val.length - this.#scale);

    return `${significantPart}.${decimalPart}`;
  }

  #truncScale() {
    while (this.#scale > 0 && this.#unscaledValue % 10n === 0n) {
      this.#scale = this.#scale - 1;
      this.#unscaledValue = this.#unscaledValue / 10n;
    }
  }

  #unifyScale(val: Decimal): [bigint, bigint, number] {
    const scale = Math.max(this.#scale, val.#scale);
    const v1 = this.#scale < scale
      ? this.#unscaledValue * BigInt(10 ** (scale - this.#scale))
      : this.#unscaledValue;
    const v2 = val.#scale < scale
      ? val.#unscaledValue * BigInt(10 ** (scale - val.#scale))
      : val.#unscaledValue;

    return [v1, v2, scale];
  }
}