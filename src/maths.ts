/**
 * Module mathématique avec typage strict
 */

import type { Numeric, Integer, Positive, MathResult, DivisionResult } from './types';

/**
 * Additionne deux nombres
 * @param a - Premier nombre
 * @param b - Deuxième nombre
 * @returns La somme de a et b
 */
export function add(a: Numeric, b: Numeric): Numeric {
    return a + b;
}

/**
 * Soustrait deux nombres
 * @param a - Premier nombre (minuende)
 * @param b - Deuxième nombre (soustrahende)
 * @returns La différence a - b
 */
export function subtract(a: Numeric, b: Numeric): Numeric {
    return a - b;
}

/**
 * Multiplie deux nombres
 * @param a - Premier nombre
 * @param b - Deuxième nombre
 * @returns Le produit de a et b
 */
export function multiply(a: Numeric, b: Numeric): Numeric {
    return a * b;
}

/**
 * Divise deux nombres
 * @param a - Dividende
 * @param b - Diviseur
 * @returns Résultat de la division ou un objet d'erreur
 * @throws Error si divisor est 0
 */
export function divide(a: Numeric, b: Numeric): DivisionResult {
    if (b === 0) {
        return {
            value: NaN,
            isValid: false,
            dividend: a,
            divisor: b,
        };
    }

    return {
        value: a / b,
        isValid: true,
        dividend: a,
        divisor: b,
        remainder: a % b,
    };
}

/**
 * Calcule la puissance (a^b)
 * @param base - La base
 * @param exponent - L'exposant
 * @returns base élevée à la puissance exponent
 */
export function power(base: Numeric, exponent: Numeric): Numeric {
    return Math.pow(base, exponent);
}

/**
 * Calcule la racine carrée
 * @param value - Le nombre
 * @returns La racine carrée du nombre
 */
export function sqrt(value: Numeric): MathResult {
    if (value < 0) {
        return {
            value: NaN,
            isValid: false,
        };
    }

    return {
        value: Math.sqrt(value),
        isValid: true,
    };
}

/**
 * Calcule la valeur absolue
 * @param value - Le nombre
 * @returns La valeur absolue du nombre
 */
export function abs(value: Numeric): Numeric {
    return Math.abs(value);
}

/**
 * Arrondit un nombre à un nombre de décimales spécifié
 * @param value - Le nombre à arrondir
 * @param decimals - Le nombre de décimales (par défaut: 0)
 * @returns Le nombre arrondi
 */
export function round(value: Numeric, decimals: Integer = 0): Numeric {
    const factor = Math.pow(10, decimals);
    return Math.round(value * factor) / factor;
}

/**
 * Calcule le PGCD (Plus Grand Commun Diviseur)
 * @param a - Premier nombre
 * @param b - Deuxième nombre
 * @returns Le PGCD de a et b
 */
export function gcd(a: Integer, b: Integer): Integer {
    a = Math.abs(a) as Integer;
    b = Math.abs(b) as Integer;

    while (b !== 0) {
        const temp = b as Integer;
        b = (a % b) as Integer;
        a = temp;
    }

    return a as Integer;
}

/**
 * Calcule le PPCM (Plus Petit Commun Multiple)
 * @param a - Premier nombre
 * @param b - Deuxième nombre
 * @returns Le PPCM de a et b
 */
export function lcm(a: Integer, b: Integer): Integer {
    return (Math.abs(a * b) / gcd(a, b)) as Integer;
}

/**
 * Vérifie si un nombre est pair
 * @param value - Le nombre
 * @returns true si le nombre est pair, false sinon
 */
export function isEven(value: Integer): boolean {
    return value % 2 === 0;
}

/**
 * Vérifie si un nombre est impair
 * @param value - Le nombre
 * @returns true si le nombre est impair, false sinon
 */
export function isOdd(value: Integer): boolean {
    return value % 2 !== 0;
}

/**
 * Limite un nombre entre un minimum et un maximum
 * @param value - Le nombre à limiter
 * @param min - La limite inférieure
 * @param max - La limite supérieure
 * @returns La valeur limitée
 */
export function clamp(value: Numeric, min: Numeric, max: Numeric): Numeric {
    return Math.max(min, Math.min(max, value));
}
