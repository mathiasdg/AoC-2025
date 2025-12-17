import { describe, it, expect, beforeEach } from "bun:test"
import { Dial } from '../src/Dial'

describe('Dial', () => {
  let dial: Dial

  beforeEach(() => {
    dial = new Dial(50, false);
  })

  it('should start at position 50', () => {
    expect(dial.getPosition()).toBe(50);
  })

  it('should rotate L68 to point at 82', () => {
    expect(dial.rotate('L68')).toBe(82);
    expect(dial.getZeroCount()).toBe(0)
  })

  it('should rotate L168 to point at 82', () => {
    expect(dial.rotate('L168')).toBe(82);
    expect(dial.getZeroCount()).toBe(0)
  })

  it('should rotate L268 to point at 82', () => {
    expect(dial.rotate('L268')).toBe(82);
    expect(dial.getZeroCount()).toBe(0)
  })

  it('should rotate R69 to point at 19', () => {
    expect(dial.rotate('R69')).toBe(19);
    expect(dial.getZeroCount()).toBe(0)
  })

  it('should rotate R169 to point at 19', () => {
    expect(dial.rotate('R169')).toBe(19);
    expect(dial.getZeroCount()).toBe(0)
  })

  it('should rotate R369 to point at 19', () => {
    expect(dial.rotate('R369')).toBe(19);
    expect(dial.getZeroCount()).toBe(0)
  })

  it('should rotate L68 to point at 82 and count passes through 0', () => {
    dial = new Dial(50, true);
    expect(dial.rotate('L68')).toBe(82);
    expect(dial.getZeroCount()).toBe(1)
  })

  it('should follow the complete rotation sequence', () => {
    rotateSequence(dial)
  })

  it('should be 3 times zero after the rotation sequence', () => {
    rotateSequence(dial)
    expect(dial.getZeroCount()).toBe(3)
  })

  it('passes 3 times through 0, when following the sequence', () => {
    dial = new Dial(50, true);
    rotateSequence(dial)
    expect(dial.getZeroCount()).toBe(6)
  })

  it('should pass 7 times through 0, when spinning an L690', () => {
    dial = new Dial(50, true);
    expect(dial.rotate('L690')).toBe(60);
    expect(dial.getZeroCount()).toBe(7)
  })

  it('should pass 7 times through 0, when spinning an R690', () => {
    dial = new Dial(50, true);
    expect(dial.rotate('R690')).toBe(40);
    expect(dial.getZeroCount()).toBe(7)
  })
  
  it('should pass 0 times through 0, when spinning an L69', () => {
    dial = new Dial(72, true);
    expect(dial.rotate('L69')).toBe(3);
    expect(dial.getZeroCount()).toBe(0)
  })

  it('should pass 0 times through 0, when spinning an R69', () => {
    dial = new Dial(11, true);
    expect(dial.rotate('R69')).toBe(80);
    expect(dial.getZeroCount()).toBe(0)
  })
  
  it('should pass 1 times through 0, when spinning an L69', () => {
    dial = new Dial(69, true);
    expect(dial.rotate('L69')).toBe(0);
    expect(dial.getZeroCount()).toBe(1)
  })

  it('should pass 1 times through 0, when spinning an L72', () => {
    dial = new Dial(69, true);
    expect(dial.rotate('L72')).toBe(97);
    expect(dial.getZeroCount()).toBe(1)
  })

  it('should pass 4 times through 0, when spinning an L369', () => {
    dial = new Dial(69, true);
    expect(dial.rotate('L369')).toBe(0);
    expect(dial.getZeroCount()).toBe(4)
  })

  it('should pass 4 times through 0, when spinning an L372', () => {
    dial = new Dial(69, true);
    expect(dial.rotate('L372')).toBe(97);
    expect(dial.getZeroCount()).toBe(4)
  })
  
  it('should pass 1 times through 0, when spinning an R69', () => {
    dial = new Dial(31, true);
    expect(dial.rotate('R69')).toBe(0);
    expect(dial.getZeroCount()).toBe(1)
  })

  it('should pass 1 times through 0, when spinning an R72', () => {
    dial = new Dial(31, true);
    expect(dial.rotate('R72')).toBe(3);
    expect(dial.getZeroCount()).toBe(1)
  })

  it('should pass 4 times through 0, when spinning an R369', () => {
    dial = new Dial(31, true);
    expect(dial.rotate('R369')).toBe(0);
    expect(dial.getZeroCount()).toBe(4)
  })

  it('should pass 4 times through 0, when spinning an R372', () => {
    dial = new Dial(31, true);
    expect(dial.rotate('R372')).toBe(3);
    expect(dial.getZeroCount()).toBe(4)
  })
})

function rotateSequence(dial: Dial): void {
    // Start at 50
    expect(dial.getPosition()).toBe(50)
    // Rotate L68 to point at 82
    expect(dial.rotate('L68')).toBe(82)
    // Rotate L30 to point at 52
    expect(dial.rotate('L30')).toBe(52)
    // Rotate R48 to point at 0
    expect(dial.rotate('R48')).toBe(0)
    // Rotate L5 to point at 95
    expect(dial.rotate('L5')).toBe(95)
    // Rotate R60 to point at 55
    expect(dial.rotate('R60')).toBe(55)
    // Rotate L55 to point at 0
    expect(dial.rotate('L55')).toBe(0)
    // Rotate L1 to point at 99
    expect(dial.rotate('L1')).toBe(99)
    // Rotate L99 to point at 0
    expect(dial.rotate('L99')).toBe(0)
    // Rotate R14 to point at 14
    expect(dial.rotate('R14')).toBe(14)
    // Rotate L82 to point at 32
    expect(dial.rotate('L82')).toBe(32)
}
