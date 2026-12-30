import { describe, expect, it } from 'vitest';
import {
  binaryAddDetailed,
  binarySubtractBorrowDetailed,
  binarySubtractOnesCompDetailed,
  binarySubtractTwosCompDetailed,
  computeOnesComplement,
  computeTwosComplement,
  convertNumberDetailed,
  encode8BitSigned,
  validateBaseInput,
} from '../src/engine/numberSystems';

describe('Number Systems & Binary Arithmetic Engine', () => {
  it('converts across ALL 12 base pairs accurately (Revision Sheet & Lab 02)', () => {
    expect(convertNumberDetailed('45', 10, 2).output).toBe('101101');
    expect(convertNumberDetailed('19.5', 10, 2).output).toBe('10011.1');
    expect(convertNumberDetailed('0.625', 10, 2).output).toBe('0.101');
    expect(convertNumberDetailed('256.75', 10, 2).output).toBe('100000000.11');
    expect(convertNumberDetailed('73', 10, 8).output).toBe('111');
    expect(convertNumberDetailed('200', 10, 8).output).toBe('310');
    expect(convertNumberDetailed('214', 10, 16).output).toBe('D6');
    expect(convertNumberDetailed('110.11', 2, 10).output).toBe('6.75');
    expect(convertNumberDetailed('10110', 2, 8).output).toBe('26');
    expect(convertNumberDetailed('101101', 2, 16).output).toBe('2D');
    expect(convertNumberDetailed('2C', 16, 2).output).toBe('00101100');
    expect(convertNumberDetailed('2C', 16, 8).output).toBe('54');
    expect(convertNumberDetailed('54', 8, 16).output).toBe('2C');
    expect(convertNumberDetailed('B9', 16, 10).output).toBe('185');
    expect(convertNumberDetailed('142', 8, 10).output).toBe('98');
  });

  it('flags invalid digits per base (including Lab 02 trap (187)_8)', () => {
    expect(validateBaseInput('187', 8).valid).toBe(false);
    expect(validateBaseInput('102', 2).valid).toBe(false);
    expect(validateBaseInput('2G', 16).valid).toBe(false);
    expect(validateBaseInput('177', 8).valid).toBe(true);
    expect(validateBaseInput('37FD', 16).valid).toBe(true);
  });

  it('computes binary addition, complements, and 8-bit signed encodings', () => {
    expect(binaryAddDetailed('1101', '1011').sum).toBe('11000');
    expect(binaryAddDetailed('1101.1', '1011.1').decSum).toBe(25);
    expect(computeOnesComplement('0110')).toBe('1001');
    expect(computeTwosComplement('1010')).toBe('0110');
    expect(encode8BitSigned(-45).twosComplement).toBe('11010011');
    expect(encode8BitSigned(-128).twosComplement).toBe('10000000');
    expect(encode8BitSigned(5).signMagnitude).toBe('00000101');
  });

  it('matches official Revision Sheet & Lab 03 subtraction results (Borrow, 1s, 2s)', () => {
    // A > B
    expect(binarySubtractBorrowDetailed('1100', '0101').resultNormalized).toBe('111');
    expect(binarySubtractBorrowDetailed('1110.01', '1010.1').resultNormalized).toBe('11.11');
    expect(binarySubtractOnesCompDetailed('1110', '1001').resultBits).toBe('0101');
    expect(binarySubtractOnesCompDetailed('1110', '1001').carryOut).toBe(1);
    expect(binarySubtractTwosCompDetailed('1111', '1000').resultBits).toBe('0111');
    expect(binarySubtractTwosCompDetailed('1111', '1000').carryOut).toBe(1);

    // A < B (negative, no carry)
    expect(binarySubtractOnesCompDetailed('0100', '1010').resultBits).toBe('-0110');
    expect(binarySubtractOnesCompDetailed('0100', '1010').carryOut).toBe(0);
    expect(binarySubtractTwosCompDetailed('0011', '1001').resultBits).toBe('-0110');
    expect(binarySubtractTwosCompDetailed('0011', '1001').carryOut).toBe(0);
    // A == B edge case in 1's complement (should report zero cleanly, not NEGATIVE)
    const eqOnes = binarySubtractOnesCompDetailed('0101', '0101');
    expect(eqOnes.isNegative).toBe(false);
    expect(eqOnes.resultBits).toBe('0000');
    expect(eqOnes.stepsEn.some((s) => /Result is NEGATIVE/i.test(s))).toBe(false);
    expect(eqOnes.stepsAr.some((s) => /الناتج سالب/.test(s))).toBe(false);
  });
});
