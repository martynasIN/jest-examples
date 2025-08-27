// Matematinės funkcijos testavimui

/**
 * Sudeda du skaičius
 * @param {number} a - Pirmas skaičius
 * @param {number} b - Antras skaičius
 * @returns {number} Suma
 */
export function add(a, b) {
  return a + b;
}

/**
 * Atima du skaičius
 * @param {number} a - Pirmas skaičius
 * @param {number} b - Antras skaičius
 * @returns {number} Skirtumas
 */
export function subtract(a, b) {
  return a - b;
}

/**
 * Daugina du skaičius
 * @param {number} a - Pirmas skaičius
 * @param {number} b - Antras skaičius
 * @returns {number} Sandauga
 */
export function multiply(a, b) {
  return a * b;
}

/**
 * Dalija du skaičius
 * @param {number} a - Pirmas skaičius
 * @param {number} b - Antras skaičius
 * @returns {number} Dalmuo
 * @throws {Error} Jei daliklis yra 0
 */
export function divide(a, b) {
  if (b === 0) {
    throw new Error('Negalima dalinti iš nulio');
  }
  return a / b;
}

/**
 * Skaičiaus laipsnis
 * @param {number} base - Bazė
 * @param {number} exponent - Laipsnis
 * @returns {number} Rezultatas
 */
export function power(base, exponent) {
  return Math.pow(base, exponent);
}

/**
 * Skaičiaus kvadratinė šaknis
 * @param {number} num - Skaičius
 * @returns {number} Kvadratinė šaknis
 * @throws {Error} Jei skaičius neigiamas
 */
export function sqrt(num) {
  if (num < 0) {
    throw new Error('Negalima ištraukti šaknies iš neigiamo skaičiaus');
  }
  return Math.sqrt(num);
}
