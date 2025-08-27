import { add, subtract, multiply, divide, power, sqrt } from './math.js';

// Testų grupė matematinėms funkcijoms
describe('Matematinės funkcijos', () => {
  
  // Sudėties testai
  describe('add()', () => {
    test('turėtų sudėti du teigiamus skaičius', () => {
      expect(add(2, 3)).toBe(5);
      expect(add(10, 20)).toBe(30);
    });

    test('turėtų sudėti teigiamą ir neigiamą skaičių', () => {
      expect(add(5, -3)).toBe(2);
      expect(add(-10, 15)).toBe(5);
    });

    test('turėtų sudėti du neigiamus skaičius', () => {
      expect(add(-2, -3)).toBe(-5);
      expect(add(-10, -20)).toBe(-30);
    });

    test('turėtų grąžinti 0, kai sudedame skaičių su jo priešingumu', () => {
      expect(add(5, -5)).toBe(0);
      expect(add(-3, 3)).toBe(0);
    });
  });

  // Atimties testai
  describe('subtract()', () => {
    test('turėtų atimti du teigiamus skaičius', () => {
      expect(subtract(5, 3)).toBe(2);
      expect(subtract(10, 4)).toBe(6);
    });

    test('turėtų atimti neigiamą skaičių', () => {
      expect(subtract(5, -3)).toBe(8);
      expect(subtract(10, -5)).toBe(15);
    });

    test('turėtų grąžinti neigiamą skaičių', () => {
      expect(subtract(3, 5)).toBe(-2);
      expect(subtract(1, 10)).toBe(-9);
    });
  });

  // Daugybos testai
  describe('multiply()', () => {
    test('turėtų dauginti du teigiamus skaičius', () => {
      expect(multiply(2, 3)).toBe(6);
      expect(multiply(5, 4)).toBe(20);
    });

    test('turėtų dauginti su nuliu', () => {
      expect(multiply(5, 0)).toBe(0);
      expect(multiply(0, 10)).toBe(0);
    });

    test('turėtų dauginti su neigiamais skaičiais', () => {
      expect(multiply(3, -2)).toBe(-6);
      expect(multiply(-4, -3)).toBe(12);
    });
  });

  // Dalybos testai
  describe('divide()', () => {
    test('turėtų padalinti du teigiamus skaičius', () => {
      expect(divide(6, 2)).toBe(3);
      expect(divide(10, 5)).toBe(2);
    });

    test('turėtų padalinti su neigiamais skaičiais', () => {
      expect(divide(6, -2)).toBe(-3);
      expect(divide(-10, 2)).toBe(-5);
    });

    test('turėtų grąžinti nulį, kai daliname nulį', () => {
      expect(divide(0, 5)).toBe(0);
    });

    test('turėtų mesti klaidą, kai daliname iš nulio', () => {
      expect(() => divide(5, 0)).toThrow('Negalima dalinti iš nulio');
      expect(() => divide(10, 0)).toThrow(Error);
    });
  });

  // Laipsnio testai
  describe('power()', () => {
    test('turėtų pakelti skaičių kvadratu', () => {
      expect(power(2, 2)).toBe(4);
      expect(power(5, 2)).toBe(25);
    });

    test('turėtų pakelti skaičių kubu', () => {
      expect(power(2, 3)).toBe(8);
      expect(power(3, 3)).toBe(27);
    });

    test('turėtų grąžinti 1, kai laipsnis 0', () => {
      expect(power(5, 0)).toBe(1);
      expect(power(10, 0)).toBe(1);
    });

    test('turėtų pakelti neigiamą skaičių', () => {
      expect(power(-2, 2)).toBe(4);
      expect(power(-3, 3)).toBe(-27);
    });
  });

  // Šaknies testai
  describe('sqrt()', () => {
    test('turėtų ištraukti kvadratinę šaknį', () => {
      expect(sqrt(4)).toBe(2);
      expect(sqrt(9)).toBe(3);
      expect(sqrt(16)).toBe(4);
    });

    test('turėtų grąžinti 0, kai skaičius 0', () => {
      expect(sqrt(0)).toBe(0);
    });

    test('turėtų mesti klaidą su neigiamais skaičiais', () => {
      expect(() => sqrt(-4)).toThrow('Negalima ištraukti šaknies iš neigiamo skaičiaus');
      expect(() => sqrt(-9)).toThrow(Error);
    });
  });
});
