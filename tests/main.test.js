import { expect, it } from 'vitest'
import { add } from '../src/main.js'

it('return 0 for an empty string', () => {
    expect(add('')).toBe(0)
})

it('return the entered number for a single number', () => {
    expect(add('1')).toBe(1)
})

it('return the sum of two numbers', () => {
    expect(add('1,2')).toBe(3)
})

it('return the sum of 5 numbers', () => {
    expect(add('1,2,3,4,5')).toBe(15)
})

it('accept new lines as separators', () => {
    expect(add('1\n2,3')).toBe(6)
})

it('support a custom delimiter', () => {
    expect(add('//;\n1;2')).toBe(3)
})

it('throw an exception for a negative number', () => {
    expect(() => add('1,-2')).toThrow('Negatives not allowed: -2')
})

it('throw an exception for negatives numbers', () => {
    expect(() => add('1,-2, -4')).toThrow('Negatives not allowed: -2, -4')
})

it('Ignore the numbers strictly superiors to 1000', () => {
    expect(add('2,1001')).toBe(2)
    expect(add('//;\n1001;2;3000;3')).toBe(5);
})

it('Support separators in between square brackets', () => {
    expect(add('//[***]\n1***2***3')).toBe(6);
})

it('Support multiple square brackets with separators in it', () => {
    expect(add('//[*][%]\n1*2%3')).toBe(6)
})

it('Support the last case', () => {
    expect(add('//[**][%%]\n1**2%%3')).toBe(6)
})