import {
  isEven, isOdd, isPrime, range, filter, map, sum, max, min,
  isEmpty, isArrayEmpty, objectSize, isPalindrome
} from './utils.js';

// Testų grupė utility funkcijoms
describe('Utility funkcijos', () => {
  
  // Skaičių patikrinimo testai
  describe('Skaičių patikrinimas', () => {
    describe('isEven()', () => {
      test('turėtų grąžinti true lyginiams skaičiams', () => {
        expect(isEven(2)).toBe(true);
        expect(isEven(4)).toBe(true);
        expect(isEven(0)).toBe(true);
        expect(isEven(-2)).toBe(true);
      });

      test('turėtų grąžinti false nelyginiams skaičiams', () => {
        expect(isEven(1)).toBe(false);
        expect(isEven(3)).toBe(false);
        expect(isEven(-1)).toBe(false);
        expect(isEven(-3)).toBe(false);
      });
    });

    describe('isOdd()', () => {
      test('turėtų grąžinti true nelyginiams skaičiams', () => {
        expect(isOdd(1)).toBe(true);
        expect(isOdd(3)).toBe(true);
        expect(isOdd(-1)).toBe(true);
        expect(isOdd(-3)).toBe(true);
      });

      test('turėtų grąžinti false lyginiams skaičiams', () => {
        expect(isOdd(2)).toBe(false);
        expect(isOdd(4)).toBe(false);
        expect(isOdd(0)).toBe(false);
        expect(isOdd(-2)).toBe(false);
      });
    });

    describe('isPrime()', () => {
      test('turėtų grąžinti true pirminiams skaičiams', () => {
        expect(isPrime(2)).toBe(true);
        expect(isPrime(3)).toBe(true);
        expect(isPrime(5)).toBe(true);
        expect(isPrime(7)).toBe(true);
        expect(isPrime(11)).toBe(true);
      });

      test('turėtų grąžinti false ne pirminiams skaičiams', () => {
        expect(isPrime(1)).toBe(false);
        expect(isPrime(4)).toBe(false);
        expect(isPrime(6)).toBe(false);
        expect(isPrime(8)).toBe(false);
        expect(isPrime(9)).toBe(false);
      });

      test('turėtų grąžinti false neigiamiems skaičiams', () => {
        expect(isPrime(-2)).toBe(false);
        expect(isPrime(-3)).toBe(false);
      });
    });
  });

  // Masyvų operacijų testai
  describe('Masyvų operacijos', () => {
    describe('range()', () => {
      test('turėtų sukurti masyvą nuo start iki end', () => {
        expect(range(1, 5)).toEqual([1, 2, 3, 4, 5]);
        expect(range(0, 3)).toEqual([0, 1, 2, 3]);
        expect(range(-2, 2)).toEqual([-2, -1, 0, 1, 2]);
      });

      test('turėtų grąžinti tuščią masyvą, kai start > end', () => {
        expect(range(5, 1)).toEqual([]);
        expect(range(3, 0)).toEqual([]);
      });

      test('turėtų grąžinti masyvą su vienu elementu, kai start === end', () => {
        expect(range(5, 5)).toEqual([5]);
        expect(range(0, 0)).toEqual([0]);
      });
    });

    describe('filter()', () => {
      test('turėtų filtruoti masyvą pagal sąlygą', () => {
        const numbers = [1, 2, 3, 4, 5, 6];
        const isEven = (num) => num % 2 === 0;
        
        expect(filter(numbers, isEven)).toEqual([2, 4, 6]);
      });

      test('turėtų grąžinti tuščią masyvą, jei niekas neatitinka sąlygos', () => {
        const numbers = [1, 3, 5, 7];
        const isEven = (num) => num % 2 === 0;
        
        expect(filter(numbers, isEven)).toEqual([]);
      });
    });

    describe('map()', () => {
      test('turėtų transformuoti masyvo elementus', () => {
        const numbers = [1, 2, 3, 4];
        const double = (num) => num * 2;
        
        expect(map(numbers, double)).toEqual([2, 4, 6, 8]);
      });

      test('turėtų grąžinti tuščią masyvą tuščiam masyvui', () => {
        const emptyArray = [];
        const double = (num) => num * 2;
        
        expect(map(emptyArray, double)).toEqual([]);
      });
    });

    describe('sum()', () => {
      test('turėtų sumuoti masyvo elementus', () => {
        expect(sum([1, 2, 3, 4, 5])).toBe(15);
        expect(sum([0, 0, 0])).toBe(0);
        expect(sum([-1, -2, -3])).toBe(-6);
      });

      test('turėtų grąžinti 0 tuščiam masyvui', () => {
        expect(sum([])).toBe(0);
      });
    });

    describe('max()', () => {
      test('turėtų rasti didžiausią skaičių', () => {
        expect(max([1, 2, 3, 4, 5])).toBe(5);
        expect(max([-5, -3, -1])).toBe(-1);
        expect(max([0, 0, 0])).toBe(0);
      });

      test('turėtų grąžinti undefined tuščiam masyvui', () => {
        expect(max([])).toBeUndefined();
      });
    });

    describe('min()', () => {
      test('turėtų rasti mažiausią skaičių', () => {
        expect(min([1, 2, 3, 4, 5])).toBe(1);
        expect(min([-5, -3, -1])).toBe(-5);
        expect(min([0, 0, 0])).toBe(0);
      });

      test('turėtų grąžinti undefined tuščiam masyvui', () => {
        expect(min([])).toBeUndefined();
      });
    });
  });

  // Objektų ir masyvų patikrinimo testai
  describe('Objektų ir masyvų patikrinimas', () => {
    describe('isEmpty()', () => {
      test('turėtų grąžinti true tuščiam objektui', () => {
        expect(isEmpty({})).toBe(true);
      });

      test('turėtų grąžinti false objektui su raktais', () => {
        expect(isEmpty({ key: 'value' })).toBe(false);
        expect(isEmpty({ a: 1, b: 2 })).toBe(false);
      });
    });

    describe('isArrayEmpty()', () => {
      test('turėtų grąžinti true tuščiam masyvui', () => {
        expect(isArrayEmpty([])).toBe(true);
      });

      test('turėtų grąžinti false masyvui su elementais', () => {
        expect(isArrayEmpty([1])).toBe(false);
        expect(isArrayEmpty([1, 2, 3])).toBe(false);
      });
    });

    describe('objectSize()', () => {
      test('turėtų grąžinti objekto raktų skaičių', () => {
        expect(objectSize({})).toBe(0);
        expect(objectSize({ key: 'value' })).toBe(1);
        expect(objectSize({ a: 1, b: 2, c: 3 })).toBe(3);
      });
    });
  });

  // Eilutės testai
  describe('Eilutės operacijos', () => {
    describe('isPalindrome()', () => {
      test('turėtų grąžinti true palindromams', () => {
        expect(isPalindrome('racecar')).toBe(true);
        expect(isPalindrome('A man a plan a canal Panama')).toBe(true);
        expect(isPalindrome('Was it a car or a cat I saw?')).toBe(true);
        expect(isPalindrome('12321')).toBe(true);
      });

      test('turėtų grąžinti false ne palindromams', () => {
        expect(isPalindrome('hello')).toBe(false);
        expect(isPalindrome('world')).toBe(false);
        expect(isPalindrome('JavaScript')).toBe(false);
      });

      test('turėtų ignoruoti didžiąsias raides ir skyrybos ženklus', () => {
        expect(isPalindrome('RaceCar')).toBe(true);
        expect(isPalindrome('A man, a plan, a canal: Panama')).toBe(true);
      });
    });
  });
});
