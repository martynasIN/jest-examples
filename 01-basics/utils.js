// Utility funkcijos testavimui

/**
 * Patikrina ar skaičius yra lyginis
 * @param {number} num - Skaičius
 * @returns {boolean} true jei lyginis, false jei nelyginis
 */
export function isEven(num) {
  return num % 2 === 0;
}

/**
 * Patikrina ar skaičius yra nelyginis
 * @param {number} num - Skaičius
 * @returns {boolean} true jei nelyginis, false jei lyginis
 */
export function isOdd(num) {
  return num % 2 !== 0;
}

/**
 * Patikrina ar skaičius yra pirminis
 * @param {number} num - Skaičius
 * @returns {boolean} true jei pirminis, false jei ne
 */
export function isPrime(num) {
  if (num < 2) return false;
  if (num === 2) return true;
  if (num % 2 === 0) return false;
  
  for (let i = 3; i <= Math.sqrt(num); i += 2) {
    if (num % i === 0) return false;
  }
  return true;
}

/**
 * Grąžina masyvą su skaičiais nuo start iki end
 * @param {number} start - Pradžios skaičius
 * @param {number} end - Pabaigos skaičius
 * @returns {number[]} Skaičių masyvas
 */
export function range(start, end) {
  const result = [];
  for (let i = start; i <= end; i++) {
    result.push(i);
  }
  return result;
}

/**
 * Filtruoja masyvą pagal sąlygą
 * @param {Array} array - Masyvas
 * @param {Function} predicate - Filtravimo funkcija
 * @returns {Array} Filtruotas masyvas
 */
export function filter(array, predicate) {
  return array.filter(predicate);
}

/**
 * Mapina masyvą su transformacijos funkcija
 * @param {Array} array - Masyvas
 * @param {Function} transform - Transformacijos funkcija
 * @returns {Array} Transformuotas masyvas
 */
export function map(array, transform) {
  return array.map(transform);
}

/**
 * Sumuoja masyvo elementus
 * @param {Array} array - Skaičių masyvas
 * @returns {number} Suma
 */
export function sum(array) {
  return array.reduce((acc, curr) => acc + curr, 0);
}

/**
 * Randa didžiausią skaičių masyve
 * @param {Array} array - Skaičių masyvas
 * @returns {number} Didžiausias skaičius
 */
export function max(array) {
  if (array.length === 0) return undefined;
  return Math.max(...array);
}

/**
 * Randa mažiausią skaičių masyve
 * @param {Array} array - Skaičių masyvas
 * @returns {number} Mažiausias skaičius
 */
export function min(array) {
  if (array.length === 0) return undefined;
  return Math.min(...array);
}

/**
 * Patikrina ar objektas yra tuščias
 * @param {Object} obj - Objektas
 * @returns {boolean} true jei tuščias, false jei ne
 */
export function isEmpty(obj) {
  return Object.keys(obj).length === 0;
}

/**
 * Patikrina ar masyvas yra tuščias
 * @param {Array} array - Masyvas
 * @returns {boolean} true jei tuščias, false jei ne
 */
export function isArrayEmpty(array) {
  return array.length === 0;
}

/**
 * Grąžina objekto raktų skaičių
 * @param {Object} obj - Objektas
 * @returns {number} Raktų skaičius
 */
export function objectSize(obj) {
  return Object.keys(obj).length;
}

/**
 * Patikrina ar eilutė yra palindromas
 * @param {string} str - Eilutė
 * @returns {boolean} true jei palindromas, false jei ne
 */
export function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, '');
  return cleaned === cleaned.split('').reverse().join('');
}
