/**
 * Types stricts pour le module mathématique
 */

export type Numeric = number;
export type Integer = number & { readonly __brand: 'Integer' };
export type Positive = number & { readonly __brand: 'Positive' };

export interface MathResult {
    value: number;
    isValid: boolean;
}

export interface DivisionResult extends MathResult {
    dividend: Numeric;
    divisor: Numeric;
    remainder?: Numeric;
}

/**
 * Fonction utilitaire pour créer un nombre entier
 */
export function asInteger(value: number): Integer {
    if (!Number.isInteger(value)) {
        throw new Error(`${value} n'est pas un nombre entier`);
    }
    return value as Integer;
}

/**
 * Fonction utilitaire pour créer un nombre positif
 */
export function asPositive(value: number): Positive {
    if (value <= 0) {
        throw new Error(`${value} n'est pas un nombre positif`);
    }
    return value as Positive;
}
