// Mock funkcijų pavyzdžiai

/**
 * Simuliuoja API užklausą
 * @param {string} url - API URL
 * @returns {Promise<Object>} API atsakymas
 */
export function apiCall(url) {
  // Ši funkcija bus mockinama testuose
  return fetch(url).then(response => response.json());
}

/**
 * Simuliuoja duomenų validaciją
 * @param {Object} data - Validuoti duomenys
 * @returns {boolean} Validacijos rezultatas
 */
export function validateUserData(data) {
  // Ši funkcija bus mockinama testuose
  return data.name && data.email && data.age >= 18;
}

/**
 * Simuliuoja duomenų išsaugojimą į duomenų bazę
 * @param {Object} data - Išsaugoti duomenys
 * @returns {Promise<Object>} Išsaugojimo rezultatas
 */
export function saveToDatabase(data) {
  // Ši funkcija bus mockinama testuose
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, id: 'db-123', data });
    }, 100);
  });
}

/**
 * Simuliuoja email siuntimą
 * @param {string} to - Gavėjo email
 * @param {string} subject - Email tema
 * @param {string} body - Email turinys
 * @returns {Promise<Object>} Siuntimo rezultatas
 */
export function sendEmail(to, subject, body) {
  // Ši funkcija bus mockinama testuose
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ success: true, messageId: 'email-456' });
    }, 200);
  });
}

/**
 * Simuliuoja failo nuskaitymą
 * @param {string} filename - Failo pavadinimas
 * @returns {Promise<string>} Failo turinys
 */
export function readFileFromDisk(filename) {
  // Ši funkcija bus mockinama testuose
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (filename === 'config.json') {
        resolve('{"setting": "value"}');
      } else {
        reject(new Error('Failas nerastas'));
      }
    }, 150);
  });
}

/**
 * Simuliuoja logginą
 * @param {string} level - Log lygis
 * @param {string} message - Log pranešimas
 */
export function logMessage(level, message) {
  // Ši funkcija bus mockinama testuose
  console.log(`[${level.toUpperCase()}] ${message}`);
}

/**
 * Simuliuoja konfigūracijos nuskaitymą
 * @returns {Object} Konfigūracija
 */
export function getConfig() {
  // Ši funkcija bus mockinama testuose
  return {
    apiUrl: 'https://api.example.com',
    timeout: 5000,
    retries: 3
  };
}

/**
 * Simuliuoja duomenų transformaciją
 * @param {Array} data - Transformuoti duomenys
 * @param {Function} transformer - Transformacijos funkcija
 * @returns {Array} Transformuoti duomenys
 */
export function transformData(data, transformer) {
  // Ši funkcija bus mockinama testuose
  return data.map(transformer);
}

/**
 * Simuliuoja cache operacijas
 * @param {string} key - Cache raktas
 * @param {*} value - Cache reikšmė
 * @param {number} ttl - Time to live
 */
export function setCache(key, value, ttl = 3600) {
  // Ši funkcija bus mockinama testuose
  const expiry = Date.now() + (ttl * 1000);
  const cacheData = { value, expiry };
  
  // Simuliuojame cache išsaugojimą
  localStorage.setItem(key, JSON.stringify(cacheData));
}

/**
 * Simuliuoja cache nuskaitymą
 * @param {string} key - Cache raktas
 * @returns {*} Cache reikšmė arba null
 */
export function getCache(key) {
  // Ši funkcija bus mockinama testuose
  try {
    const cached = localStorage.getItem(key);
    if (!cached) return null;
    
    const cacheData = JSON.parse(cached);
    if (Date.now() > cacheData.expiry) {
      localStorage.removeItem(key);
      return null;
    }
    
    return cacheData.value;
  } catch {
    return null;
  }
}
