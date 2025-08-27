// Asinchroninės funkcijos testavimui

/**
 * Simuliuoja API užklausą su Promise
 * @param {string} endpoint - API endpoint
 * @param {number} delay - Vėlavimas milisekundėmis
 * @returns {Promise<Object>} API atsakymas
 */
export function fetchData(endpoint, delay = 1000) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (endpoint === 'error') {
        reject(new Error('API klaida'));
      } else {
        resolve({
          data: `Duomenys iš ${endpoint}`,
          timestamp: new Date().toISOString(),
          status: 'success'
        });
      }
    }, delay);
  });
}

/**
 * Simuliuoja failo nuskaitymą
 * @param {string} filename - Failo pavadinimas
 * @returns {Promise<string>} Failo turinys
 */
export function readFile(filename) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (filename === 'nonexistent.txt') {
        reject(new Error('Failas nerastas'));
      } else {
        resolve(`Failo ${filename} turinys`);
      }
    }, 500);
  });
}

/**
 * Simuliuoja duomenų išsaugojimą
 * @param {Object} data - Išsaugoti duomenys
 * @returns {Promise<Object>} Išsaugojimo rezultatas
 */
export function saveData(data) {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({
        success: true,
        id: Math.random().toString(36).substr(2, 9),
        timestamp: new Date().toISOString(),
        savedData: data
      });
    }, 300);
  });
}

/**
 * Simuliuoja kelias API užklausas vienu metu
 * @param {Array<string>} endpoints - API endpoint masyvas
 * @returns {Promise<Array>} Visų užklausų rezultatai
 */
export function fetchMultipleData(endpoints) {
  const promises = endpoints.map(endpoint => fetchData(endpoint, 200));
  return Promise.all(promises);
}

/**
 * Simuliuoja API užklausą su timeout
 * @param {string} endpoint - API endpoint
 * @param {number} timeout - Timeout milisekundėmis
 * @returns {Promise<Object>} API atsakymas
 */
export function fetchDataWithTimeout(endpoint, timeout = 5000) {
  return Promise.race([
    fetchData(endpoint),
    new Promise((_, reject) => 
      setTimeout(() => reject(new Error('Timeout')), timeout)
    )
  ]);
}

/**
 * Simuliuoja duomenų validaciją
 * @param {Object} data - Validuoti duomenys
 * @returns {Promise<Object>} Validacijos rezultatas
 */
export function validateData(data) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!data.name || !data.email) {
        reject(new Error('Trūksta privalomų laukų'));
      } else if (!data.email.includes('@')) {
        reject(new Error('Neteisingas email formatas'));
      } else {
        resolve({
          valid: true,
          message: 'Duomenys validūs',
          validatedData: data
        });
      }
    }, 100);
  });
}
