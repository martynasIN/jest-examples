import {
  apiCall, validateUserData, saveToDatabase, sendEmail,
  readFileFromDisk, logMessage, getConfig, transformData,
  setCache, getCache
} from './mocks.js';

// Mock fetch globaliai
global.fetch = jest.fn();

// Mock localStorage
const localStorageMock = {
  getItem: jest.fn(),
  setItem: jest.fn(),
  removeItem: jest.fn(),
  clear: jest.fn(),
};
global.localStorage = localStorageMock;

// Mock console.log
global.console.log = jest.fn();

// Testų grupė mock funkcijoms
describe('Mock funkcijų testai', () => {
  
  // Prieš kiekvieną testą išvalome mockus
  beforeEach(() => {
    jest.clearAllMocks();
    localStorageMock.getItem.mockClear();
    localStorageMock.setItem.mockClear();
    localStorageMock.removeItem.mockClear();
  });

  // API užklausų testai su mock fetch
  describe('apiCall() su mock fetch', () => {
    test('turėtų grąžinti duomenis sėkmingai', async () => {
      const mockResponse = { id: 1, name: 'Test' };
      const mockJson = jest.fn().mockResolvedValue(mockResponse);
      
      global.fetch.mockResolvedValue({
        json: mockJson
      });

      const result = await apiCall('https://api.example.com/users');
      
      expect(fetch).toHaveBeenCalledWith('https://api.example.com/users');
      expect(mockJson).toHaveBeenCalled();
      expect(result).toEqual(mockResponse);
    });

    test('turėtų mesti klaidą su neteisingu URL', async () => {
      global.fetch.mockRejectedValue(new Error('Network error'));

      await expect(apiCall('invalid-url')).rejects.toThrow('Network error');
      expect(fetch).toHaveBeenCalledWith('invalid-url');
    });
  });

  // Duomenų validacijos testai
  describe('validateUserData()', () => {
    test('turėtų grąžinti true teisingiems duomenims', () => {
      const validData = { name: 'Jonas', email: 'jonas@example.com', age: 25 };
      
      expect(validateUserData(validData)).toBe(true);
    });

    test('turėtų grąžinti false be vardo', () => {
      const invalidData = { email: 'jonas@example.com', age: 25 };
      
      expect(validateUserData(invalidData)).toBe(false);
    });

    test('turėtų grąžinti false be email', () => {
      const invalidData = { name: 'Jonas', age: 25 };
      
      expect(validateUserData(invalidData)).toBe(false);
    });

    test('turėtų grąžinti false su jaunesniu nei 18', () => {
      const invalidData = { name: 'Jonas', email: 'jonas@example.com', age: 16 };
      
      expect(validateUserData(invalidData)).toBe(false);
    });
  });

  // Duomenų bazės testai su mock
  describe('saveToDatabase()', () => {
    test('turėtų išsaugoti duomenis sėkmingai', async () => {
      const testData = { name: 'Test', value: 123 };
      const result = await saveToDatabase(testData);
      
      expect(result.success).toBe(true);
      expect(result).toHaveProperty('id');
      expect(result.data).toEqual(testData);
    });

    test('turėtų grąžinti unikalų ID', async () => {
      const result1 = await saveToDatabase({ test: 1 });
      const result2 = await saveToDatabase({ test: 2 });
      
      expect(result1.id).not.toBe(result2.id);
    });
  });

  // Email siuntimo testai
  describe('sendEmail()', () => {
    test('turėtų išsiųsti email sėkmingai', async () => {
      const result = await sendEmail('test@example.com', 'Test', 'Test body');
      
      expect(result.success).toBe(true);
      expect(result).toHaveProperty('messageId');
    });
  });

  // Failo nuskaitymo testai
  describe('readFileFromDisk()', () => {
    test('turėtų nuskaityti config.json sėkmingai', async () => {
      const content = await readFileFromDisk('config.json');
      
      expect(content).toBe('{"setting": "value"}');
    });

    test('turėtų mesti klaidą neegzistuojančiam failui', async () => {
      await expect(readFileFromDisk('nonexistent.txt')).rejects.toThrow('Failas nerastas');
    });
  });

  // Logging testai su mock console
  describe('logMessage() su mock console', () => {
    test('turėtų išspausdinti log pranešimą', () => {
      logMessage('info', 'Test message');
      
      expect(console.log).toHaveBeenCalledWith('[INFO] Test message');
    });

    test('turėtų išspausdinti error log', () => {
      logMessage('error', 'Error message');
      
      expect(console.log).toHaveBeenCalledWith('[ERROR] Error message');
    });
  });

  // Konfigūracijos testai
  describe('getConfig()', () => {
    test('turėtų grąžinti konfigūraciją', () => {
      const config = getConfig();
      
      expect(config).toHaveProperty('apiUrl');
      expect(config).toHaveProperty('timeout');
      expect(config).toHaveProperty('retries');
      expect(config.apiUrl).toBe('https://api.example.com');
      expect(config.timeout).toBe(5000);
      expect(config.retries).toBe(3);
    });
  });

  // Duomenų transformacijos testai
  describe('transformData()', () => {
    test('turėtų transformuoti duomenis su funkcija', () => {
      const data = [1, 2, 3, 4];
      const double = (num) => num * 2;
      
      const result = transformData(data, double);
      
      expect(result).toEqual([2, 4, 6, 8]);
    });

    test('turėtų grąžinti tuščią masyvą tuščiam duomenų masyvui', () => {
      const result = transformData([], (x) => x);
      
      expect(result).toEqual([]);
    });
  });

  // Cache operacijų testai su mock localStorage
  describe('Cache operacijos su mock localStorage', () => {
    test('turėtų išsaugoti duomenis į cache', () => {
      const testData = { name: 'Test', value: 123 };
      
      setCache('test-key', testData, 3600);
      
      expect(localStorage.setItem).toHaveBeenCalledWith('test-key', expect.any(String));
    });

    test('turėtų nuskaityti duomenis iš cache', () => {
      const testData = { name: 'Test', value: 123 };
      const cacheData = { value: testData, expiry: Date.now() + 3600000 };
      
      localStorageMock.getItem.mockReturnValue(JSON.stringify(cacheData));
      
      const result = getCache('test-key');
      
      expect(localStorage.getItem).toHaveBeenCalledWith('test-key');
      expect(result).toEqual(testData);
    });

    test('turėtų grąžinti null neegzistuojančiam cache raktui', () => {
      localStorageMock.getItem.mockReturnValue(null);
      
      const result = getCache('nonexistent-key');
      
      expect(result).toBeNull();
    });

    test('turėtų grąžinti null pasibaigusiam cache', () => {
      const expiredCache = { value: 'test', expiry: Date.now() - 1000 };
      
      localStorageMock.getItem.mockReturnValue(JSON.stringify(expiredCache));
      
      const result = getCache('expired-key');
      
      expect(result).toBeNull();
      expect(localStorage.removeItem).toHaveBeenCalledWith('expired-key');
    });
  });

  // Mock function pavyzdžiai
  describe('Jest mock function pavyzdžiai', () => {
    test('turėtų naudoti jest.fn() mock', () => {
      const mockFn = jest.fn();
      mockFn.mockReturnValue('mocked value');
      
      expect(mockFn()).toBe('mocked value');
      expect(mockFn).toHaveBeenCalledTimes(1);
    });

    test('turėtų naudoti mockImplementation', () => {
      const mockFn = jest.fn().mockImplementation((a, b) => a + b);
      
      expect(mockFn(2, 3)).toBe(5);
      expect(mockFn).toHaveBeenCalledWith(2, 3);
    });

    test('turėtų naudoti mockReturnValueOnce', () => {
      const mockFn = jest.fn()
        .mockReturnValueOnce('first call')
        .mockReturnValueOnce('second call')
        .mockReturnValue('default');
      
      expect(mockFn()).toBe('first call');
      expect(mockFn()).toBe('second call');
      expect(mockFn()).toBe('default');
      expect(mockFn()).toBe('default');
    });
  });

  // Spy function pavyzdžiai
  describe('Jest spy function pavyzdžiai', () => {
    test('turėtų naudoti jest.spyOn', () => {
      const obj = {
        method: () => 'original'
      };
      
      const spy = jest.spyOn(obj, 'method');
      
      expect(obj.method()).toBe('original');
      expect(spy).toHaveBeenCalledTimes(1);
      
      spy.mockRestore();
    });

    test('turėtų naudoti spy su mockImplementation', () => {
      const obj = {
        method: () => 'original'
      };
      
      const spy = jest.spyOn(obj, 'method').mockImplementation(() => 'mocked');
      
      expect(obj.method()).toBe('mocked');
      expect(spy).toHaveBeenCalledTimes(1);
      
      spy.mockRestore();
    });
  });

  // Mock module pavyzdžiai
  describe('Jest mock module pavyzdžiai', () => {
    test('turėtų naudoti jest.mock()', () => {
      // Šis testas demonstruoja kaip mockinti modulius
      // Realiai naudojame jest.mock() failo viršuje
      expect(true).toBe(true);
    });
  });
});
