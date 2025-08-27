import {
  fetchData, readFile, saveData, fetchMultipleData,
  fetchDataWithTimeout, validateData
} from './async.js';

// Testų grupė asinchroninėms funkcijoms
describe('Asinchroninės funkcijos', () => {
  
  // API užklausų testai
  describe('fetchData()', () => {
    test('turėtų grąžinti duomenis sėkmingai', async () => {
      const result = await fetchData('users');
      
      expect(result).toHaveProperty('data');
      expect(result).toHaveProperty('timestamp');
      expect(result).toHaveProperty('status');
      expect(result.data).toBe('Duomenys iš users');
      expect(result.status).toBe('success');
    });

    test('turėtų mesti klaidą su "error" endpoint', async () => {
      await expect(fetchData('error')).rejects.toThrow('API klaida');
    });

    test('turėtų grąžinti duomenis su custom delay', async () => {
      const startTime = Date.now();
      await fetchData('posts', 100);
      const endTime = Date.now();
      
      expect(endTime - startTime).toBeGreaterThanOrEqual(100);
    });
  });

  // Failo nuskaitymo testai
  describe('readFile()', () => {
    test('turėtų nuskaityti failą sėkmingai', async () => {
      const content = await readFile('test.txt');
      
      expect(content).toBe('Failo test.txt turinys');
    });

    test('turėtų mesti klaidą neegzistuojančiam failui', async () => {
      await expect(readFile('nonexistent.txt')).rejects.toThrow('Failas nerastas');
    });
  });

  // Duomenų išsaugojimo testai
  describe('saveData()', () => {
    test('turėtų išsaugoti duomenis sėkmingai', async () => {
      const testData = { name: 'Test', value: 123 };
      const result = await saveData(testData);
      
      expect(result.success).toBe(true);
      expect(result).toHaveProperty('id');
      expect(result).toHaveProperty('timestamp');
      expect(result.savedData).toEqual(testData);
    });

    test('turėtų grąžinti unikalų ID', async () => {
      const result1 = await saveData({ test: 1 });
      const result2 = await saveData({ test: 2 });
      
      expect(result1.id).not.toBe(result2.id);
    });
  });

  // Kelių užklausų testai
  describe('fetchMultipleData()', () => {
    test('turėtų gauti duomenis iš kelių endpointų', async () => {
      const endpoints = ['users', 'posts', 'comments'];
      const results = await fetchMultipleData(endpoints);
      
      expect(results).toHaveLength(3);
      expect(results[0].data).toBe('Duomenys iš users');
      expect(results[1].data).toBe('Duomenys iš posts');
      expect(results[2].data).toBe('Duomenys iš comments');
    });

    test('turėtų grąžinti tuščią masyvą tuščiam endpointų sąrašui', async () => {
      const results = await fetchMultipleData([]);
      
      expect(results).toEqual([]);
    });
  });

  // Timeout testai
  describe('fetchDataWithTimeout()', () => {
    test('turėtų grąžinti duomenis prieš timeout', async () => {
      const result = await fetchDataWithTimeout('users', 1000);
      
      expect(result).toHaveProperty('data');
      expect(result.status).toBe('success');
    });

    test('turėtų mesti timeout klaidą', async () => {
      // Naudojame labai trumpą timeout, kad būtų greičiau
      await expect(fetchDataWithTimeout('users', 10)).rejects.toThrow('Timeout');
    });
  });

  // Duomenų validacijos testai
  describe('validateData()', () => {
    test('turėtų validuoti teisingus duomenis', async () => {
      const validData = { name: 'Jonas', email: 'jonas@example.com' };
      const result = await validateData(validData);
      
      expect(result.valid).toBe(true);
      expect(result.message).toBe('Duomenys validūs');
      expect(result.validatedData).toEqual(validData);
    });

    test('turėtų atmesti duomenis be vardo', async () => {
      const invalidData = { email: 'jonas@example.com' };
      
      await expect(validateData(invalidData)).rejects.toThrow('Trūksta privalomų laukų');
    });

    test('turėtų atmesti duomenis be email', async () => {
      const invalidData = { name: 'Jonas' };
      
      await expect(validateData(invalidData)).rejects.toThrow('Trūksta privalomų laukų');
    });

    test('turėtų atmesti duomenis su neteisingu email formatu', async () => {
      const invalidData = { name: 'Jonas', email: 'neteisingas-email' };
      
      await expect(validateData(invalidData)).rejects.toThrow('Neteisingas email formatas');
    });
  });

  // Testų duomenų valdymas
  describe('Testų duomenų valdymas', () => {
    // beforeEach ir afterEach pavyzdžiai
    let testData;
    
    beforeEach(() => {
      testData = { name: 'Test', email: 'test@example.com' };
    });

    afterEach(() => {
      testData = null;
    });

    test('turėtų naudoti beforeEach duomenis', async () => {
      const result = await validateData(testData);
      
      expect(result.validatedData).toEqual(testData);
    });
  });

  // Promise testing alternatyvūs metodai
  describe('Promise testing alternatyvūs metodai', () => {
    test('turėtų testuoti Promise su .then()', () => {
      return fetchData('users').then(result => {
        expect(result.status).toBe('success');
        expect(result.data).toBe('Duomenys iš users');
      });
    });

    test('turėtų testuoti Promise rejection su .catch()', () => {
      return fetchData('error').catch(error => {
        expect(error.message).toBe('API klaida');
      });
    });

    test('turėtų testuoti Promise su done callback', (done) => {
      fetchData('users').then(result => {
        expect(result.status).toBe('success');
        done();
      }).catch(done);
    });
  });
});
