/**
 * Tests pour le module mathématique
 */

import { describe, it, expect } from 'vitest';
import {
    add,
    subtract,
    multiply,
    divide,
    power,
    sqrt,
    abs,
    round,
    gcd,
    lcm,
    isEven,
    isOdd,
    clamp,
} from '../src/maths';
import type { Numeric, Integer } from '../src/types';
import { asInteger } from '../src/types';

describe('Module Mathématique', () => {
    describe('Opérations basiques', () => {
        it('devrait additionner correctement', () => {
            expect(add(2, 3)).toBe(5);
            expect(add(-2, 3)).toBe(1);
            expect(add(0, 0)).toBe(0);
            expect(add(1.5, 2.5)).toBe(4);
        });

        it('devrait soustraire correctement', () => {
            expect(subtract(5, 3)).toBe(2);
            expect(subtract(3, 5)).toBe(-2);
            expect(subtract(0, 0)).toBe(0);
            expect(subtract(1.5, 0.5)).toBe(1);
        });

        it('devrait multiplier correctement', () => {
            expect(multiply(3, 4)).toBe(12);
            expect(multiply(-3, 4)).toBe(-12);
            expect(multiply(0, 100)).toBe(0);
            expect(multiply(1.5, 2)).toBe(3);
        });

        it('devrait diviser correctement', () => {
            const result = divide(10, 2);
            expect(result.value).toBe(5);
            expect(result.isValid).toBe(true);
            expect(result.dividend).toBe(10);
            expect(result.divisor).toBe(2);
        });

        it('devrait gérer la division par zéro', () => {
            const result = divide(10, 0);
            expect(result.isValid).toBe(false);
            expect(result.value).toBeNaN();
            expect(result.dividend).toBe(10);
            expect(result.divisor).toBe(0);
        });

        it('devrait calculer la division avec reste', () => {
            const result = divide(10, 3);
            expect(result.value).toBeCloseTo(3.333, 2);
            expect(result.remainder).toBeCloseTo(1, 0);
            expect(result.isValid).toBe(true);
        });
    });

    describe('Puissances et racines', () => {
        it('devrait calculer les puissances correctement', () => {
            expect(power(2, 3)).toBe(8);
            expect(power(5, 2)).toBe(25);
            expect(power(10, 0)).toBe(1);
            expect(power(2, -1)).toBe(0.5);
        });

        it('devrait calculer les racines carrées correctement', () => {
            const result = sqrt(16);
            expect(result.value).toBe(4);
            expect(result.isValid).toBe(true);
        });

        it('devrait gérer les racines carrées de nombres négatifs', () => {
            const result = sqrt(-4);
            expect(result.isValid).toBe(false);
            expect(result.value).toBeNaN();
        });

        it('devrait calculer les racines décimales', () => {
            const result = sqrt(2);
            expect(result.value).toBeCloseTo(1.414, 2);
            expect(result.isValid).toBe(true);
        });
    });

    describe('Fonctions d\'arrondi', () => {
        it('devrait arrondir correctement sans décimales', () => {
            expect(abs(-5)).toBe(5);
            expect(abs(5)).toBe(5);
            expect(abs(0)).toBe(0);
            expect(abs(-3.14)).toBe(3.14);
        });

        it('devrait arrondir avec décimales', () => {
            expect(round(3.14159)).toBe(3);
            expect(round(3.14159, 2)).toBe(3.14);
            expect(round(3.14159, 3)).toBe(3.142);
            expect(round(3.5)).toBe(4);
        });

        it('devrait arrondir les nombres négatifs', () => {
            expect(round(-3.6)).toBe(-4);
            expect(round(-3.14159, 2)).toBe(-3.14);
        });
    });

    describe('PGCD et PPCM', () => {
        it('devrait calculer le PGCD correctement', () => {
            expect(gcd(asInteger(12), asInteger(8))).toBe(4);
            expect(gcd(asInteger(21), asInteger(14))).toBe(7);
            expect(gcd(asInteger(100), asInteger(50))).toBe(50);
            expect(gcd(asInteger(17), asInteger(19))).toBe(1);
        });

        it('devrait gérer les nombres négatifs pour le PGCD', () => {
            expect(gcd(asInteger(-12), asInteger(8))).toBe(4);
            expect(gcd(asInteger(12), asInteger(-8))).toBe(4);
            expect(gcd(asInteger(-12), asInteger(-8))).toBe(4);
        });

        it('devrait calculer le PPCM correctement', () => {
            expect(lcm(asInteger(12), asInteger(8))).toBe(24);
            expect(lcm(asInteger(21), asInteger(14))).toBe(42);
            expect(lcm(asInteger(4), asInteger(5))).toBe(20);
        });

        it('devrait gérer les nombres négatifs pour le PPCM', () => {
            expect(lcm(asInteger(-12), asInteger(8))).toBe(24);
            expect(lcm(asInteger(12), asInteger(-8))).toBe(24);
        });
    });

    describe('Vérification de parité', () => {
        it('devrait détecter les nombres pairs', () => {
            expect(isEven(asInteger(2))).toBe(true);
            expect(isEven(asInteger(0))).toBe(true);
            expect(isEven(asInteger(-4))).toBe(true);
            expect(isEven(asInteger(100))).toBe(true);
        });

        it('devrait détecter les nombres impairs', () => {
            expect(isOdd(asInteger(1))).toBe(true);
            expect(isOdd(asInteger(3))).toBe(true);
            expect(isOdd(asInteger(-5))).toBe(true);
            expect(isOdd(asInteger(99))).toBe(true);
        });

        it('pair et impair sont mutuellement exclusifs', () => {
            const numbers = [1, 2, 3, 4, 5, 0, -1, -2];
            numbers.forEach((num) => {
                const even = isEven(asInteger(num));
                const odd = isOdd(asInteger(num));
                expect(even).not.toBe(odd);
            });
        });
    });

    describe('Limitation de valeurs', () => {
        it('devrait limiter correctement entre min et max', () => {
            expect(clamp(5, 0, 10)).toBe(5);
            expect(clamp(-5, 0, 10)).toBe(0);
            expect(clamp(15, 0, 10)).toBe(10);
        });

        it('devrait gérer les valeurs décimales', () => {
            expect(clamp(5.5, 0, 10)).toBe(5.5);
            expect(clamp(-3.5, 0, 10)).toBe(0);
            expect(clamp(15.5, 0, 10)).toBe(10);
        });

        it('devrait gérer les limites égales', () => {
            expect(clamp(5, 10, 10)).toBe(10);
            expect(clamp(15, 10, 10)).toBe(10);
        });
    });

    describe('Cas de chaînage', () => {
        it('devrait permettre le chaînage d\'opérations', () => {
            let result: Numeric = 10;
            result = add(result, 5); // 15
            result = multiply(result, 2); // 30
            result = subtract(result, 5); // 25
            const divResult = divide(result, 5);
            expect(divResult.value).toBe(5);
        });

        it('devrait calculer une formule complexe', () => {
            // (2^3 + 1) * 2 - 3 = (8 + 1) * 2 - 3 = 18 - 3 = 15
            let result: Numeric = power(2, 3);
            result = add(result, 1);
            result = multiply(result, 2);
            result = subtract(result, 3);
            expect(result).toBe(15);
        });
    });
});
