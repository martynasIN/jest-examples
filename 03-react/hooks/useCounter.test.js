import { renderHook, act } from '@testing-library/react';
import { useCounter } from './useCounter';

// Testų grupė useCounter hook
describe('useCounter hook', () => {
  
  // Pradinės reikšmės testai
  describe('Pradinė reikšmė', () => {
    test('turėtų naudoti default pradinę reikšmę 0', () => {
      const { result } = renderHook(() => useCounter());
      
      expect(result.current.count).toBe(0);
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([0]);
    });

    test('turėtų naudoti custom pradinę reikšmę', () => {
      const { result } = renderHook(() => useCounter(10));
      
      expect(result.current.count).toBe(10);
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([10]);
    });

    test('turėtų naudoti neigiamą pradinę reikšmę', () => {
      const { result } = renderHook(() => useCounter(-5));
      
      expect(result.current.count).toBe(-5);
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([-5]);
    });
  });

  // Increment testai
  describe('increment()', () => {
    test('turėtų padidinti skaičių 1', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.increment();
      });
      
      expect(result.current.count).toBe(1);
      expect(result.current.historyLength).toBe(2);
      expect(result.current.getHistory()).toEqual([0, 1]);
    });

    test('turėtų padidinti skaičių kelis kartus', () => {
      const { result } = renderHook(() => useCounter(5));
      
      act(() => {
        result.current.increment();
        result.current.increment();
        result.current.increment();
      });
      
      expect(result.current.count).toBe(8);
      expect(result.current.historyLength).toBe(4);
      expect(result.current.getHistory()).toEqual([5, 6, 7, 8]);
    });

    test('turėtų veikti su neigiamais skaičiais', () => {
      const { result } = renderHook(() => useCounter(-3));
      
      act(() => {
        result.current.increment();
      });
      
      expect(result.current.count).toBe(-2);
      expect(result.current.getHistory()).toEqual([-3, -2]);
    });
  });

  // Decrement testai
  describe('decrement()', () => {
    test('turėtų sumažinti skaičių 1', () => {
      const { result } = renderHook(() => useCounter(5));
      
      act(() => {
        result.current.decrement();
      });
      
      expect(result.current.count).toBe(4);
      expect(result.current.historyLength).toBe(2);
      expect(result.current.getHistory()).toEqual([5, 4]);
    });

    test('turėtų sumažinti skaičių kelis kartus', () => {
      const { result } = renderHook(() => useCounter(10));
      
      act(() => {
        result.current.decrement();
        result.current.decrement();
        result.current.decrement();
      });
      
      expect(result.current.count).toBe(7);
      expect(result.current.historyLength).toBe(4);
      expect(result.current.getHistory()).toEqual([10, 9, 8, 7]);
    });

    test('turėtų veikti su neigiamais skaičiais', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.decrement();
      });
      
      expect(result.current.count).toBe(-1);
      expect(result.current.getHistory()).toEqual([0, -1]);
    });
  });

  // Reset testai
  describe('reset()', () => {
    test('turėtų grąžinti pradinę reikšmę', () => {
      const { result } = renderHook(() => useCounter(5));
      
      act(() => {
        result.current.increment();
        result.current.increment();
        result.current.reset();
      });
      
      expect(result.current.count).toBe(5);
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([5]);
    });

    test('turėtų išvalyti istoriją', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.increment();
        result.current.decrement();
        result.current.increment();
        result.current.reset();
      });
      
      expect(result.current.count).toBe(0);
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([0]);
    });
  });

  // SetValue testai
  describe('setValue()', () => {
    test('turėtų nustatyti naują reikšmę', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.setValue(100);
      });
      
      expect(result.current.count).toBe(100);
      expect(result.current.historyLength).toBe(2);
      expect(result.current.getHistory()).toEqual([0, 100]);
    });

    test('turėtų ignoruoti neteisingus tipus', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.setValue('invalid');
        result.current.setValue(null);
        result.current.setValue(undefined);
      });
      
      expect(result.current.count).toBe(0);
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([0]);
    });

    test('turėtų veikti su neigiamais skaičiais', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.setValue(-50);
      });
      
      expect(result.current.count).toBe(-50);
      expect(result.current.getHistory()).toEqual([0, -50]);
    });
  });

  // Istorijos testai
  describe('Istorijos funkcijos', () => {
    test('turėtų grąžinti istorijos kopiją', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.increment();
        result.current.decrement();
      });
      
      const history = result.current.getHistory();
      expect(history).toEqual([0, 1, 0]);
      
      // Patikriname ar tai yra kopija, ne reference
      history.push(999);
      expect(result.current.getHistory()).toEqual([0, 1, 0]);
    });

    test('turėtų išvalyti istoriją', () => {
      const { result } = renderHook(() => useCounter(5));
      
      act(() => {
        result.current.increment();
        result.current.decrement();
        result.current.clearHistory();
      });
      
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([5]);
    });
  });

  // Statistikos testai
  describe('Statistikos funkcijos', () => {
    test('turėtų skaičiuoti vidurkį', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.setValue(10);
        result.current.setValue(20);
        result.current.setValue(30);
      });
      
      expect(result.current.getAverage()).toBe(15); // (0 + 10 + 20 + 30) / 4 = 15
    });

    test('turėtų rasti maksimalią reikšmę', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.setValue(-5);
        result.current.setValue(100);
        result.current.setValue(50);
      });
      
      expect(result.current.getMax()).toBe(100);
    });

    test('turėtų rasti minimalią reikšmę', () => {
      const { result } = renderHook(() => useCounter(0));
      
      act(() => {
        result.current.setValue(10);
        result.current.setValue(-20);
        result.current.setValue(5);
      });
      
      expect(result.current.getMin()).toBe(-20);
    });

    test('turėtų grąžinti 0 tuščiai istorijai', () => {
      const { result } = renderHook(() => useCounter(0));
      
      expect(result.current.getAverage()).toBe(0);
      expect(result.current.getMax()).toBe(0);
      expect(result.current.getMin()).toBe(0);
    });
  });

  // Integraciniai testai
  describe('Integraciniai testai', () => {
    test('turėtų veikti su visomis funkcijomis kartu', () => {
      const { result } = renderHook(() => useCounter(10));
      
      // Pradinė būsena
      expect(result.current.count).toBe(10);
      expect(result.current.historyLength).toBe(1);
      
      // Increment
      act(() => {
        result.current.increment();
      });
      expect(result.current.count).toBe(11);
      expect(result.current.historyLength).toBe(2);
      
      // Decrement
      act(() => {
        result.current.decrement();
      });
      expect(result.current.count).toBe(10);
      expect(result.current.historyLength).toBe(3);
      
      // SetValue
      act(() => {
        result.current.setValue(25);
      });
      expect(result.current.count).toBe(25);
      expect(result.current.historyLength).toBe(4);
      
      // Statistika
      expect(result.current.getAverage()).toBe(14); // (10 + 11 + 10 + 25) / 4 = 14
      expect(result.current.getMax()).toBe(25);
      expect(result.current.getMin()).toBe(10);
      
      // Reset
      act(() => {
        result.current.reset();
      });
      expect(result.current.count).toBe(10);
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([10]);
    });

    test('turėtų išlaikyti istoriją per daugelį operacijų', () => {
      const { result } = renderHook(() => useCounter(0));
      
      const operations = [1, -1, 5, -3, 10, -5, 0];
      
      act(() => {
        operations.forEach(op => {
          if (op > 0) {
            result.current.increment();
          } else if (op < 0) {
            result.current.decrement();
          } else {
            result.current.setValue(0);
          }
        });
      });
      
      expect(result.current.count).toBe(0);
      expect(result.current.historyLength).toBe(8); // pradinė + 7 operacijos
      expect(result.current.getHistory()).toEqual([0, 1, 0, 5, 2, 12, 7, 0]);
    });
  });

  // Edge cases
  describe('Edge cases', () => {
    test('turėtų veikti su labai dideliais skaičiais', () => {
      const { result } = renderHook(() => useCounter(Number.MAX_SAFE_INTEGER));
      
      act(() => {
        result.current.increment();
      });
      
      expect(result.current.count).toBe(Number.MAX_SAFE_INTEGER + 1);
    });

    test('turėtų veikti su labai mažais skaičiais', () => {
      const { result } = renderHook(() => useCounter(Number.MIN_SAFE_INTEGER));
      
      act(() => {
        result.current.decrement();
      });
      
      expect(result.current.count).toBe(Number.MIN_SAFE_INTEGER - 1);
    });

    test('turėtų veikti su 0 operacijomis', () => {
      const { result } = renderHook(() => useCounter(5));
      
      expect(result.current.count).toBe(5);
      expect(result.current.historyLength).toBe(1);
      expect(result.current.getHistory()).toEqual([5]);
    });
  });
});
