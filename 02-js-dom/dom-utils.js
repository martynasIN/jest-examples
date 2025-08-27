// DOM utility funkcijos testavimui

/**
 * Sukuria HTML elementą su nurodytais atributais
 * @param {string} tagName - HTML tag pavadinimas
 * @param {Object} attributes - Elemento atributai
 * @param {string} textContent - Elemento tekstinis turinys
 * @returns {HTMLElement} Sukurtas HTML elementas
 */
export function createElement(tagName, attributes = {}, textContent = '') {
  const element = document.createElement(tagName);
  
  // Pridedame atributus
  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
  
  // Pridedame tekstinį turinį
  if (textContent) {
    element.textContent = textContent;
  }
  
  return element;
}

/**
 * Prideda klasę elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {string} className - Klasės pavadinimas
 */
export function addClass(element, className) {
  if (element && element.classList) {
    element.classList.add(className);
  }
}

/**
 * Pašalina klasę iš elemento
 * @param {HTMLElement} element - HTML elementas
 * @param {string} className - Klasės pavadinimas
 */
export function removeClass(element, className) {
  if (element && element.classList) {
    element.classList.remove(className);
  }
}

/**
 * Patikrina ar elementas turi klasę
 * @param {HTMLElement} element - HTML elementas
 * @param {string} className - Klasės pavadinimas
 * @returns {boolean} true jei elementas turi klasę
 */
export function hasClass(element, className) {
  return element && element.classList && element.classList.contains(className);
}

/**
 * Pakeičia elemento stilių
 * @param {HTMLElement} element - HTML elementas
 * @param {string} property - CSS savybė
 * @param {string} value - CSS reikšmė
 */
export function setStyle(element, property, value) {
  if (element && element.style) {
    element.style[property] = value;
  }
}

/**
 * Grąžina elemento stilių
 * @param {HTMLElement} element - HTML elementas
 * @param {string} property - CSS savybė
 * @returns {string} CSS reikšmė
 */
export function getStyle(element, property) {
  return element && element.style ? element.style[property] : '';
}

/**
 * Prideda atributą elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {string} name - Atributo pavadinimas
 * @param {string} value - Atributo reikšmė
 */
export function setAttribute(element, name, value) {
  if (element) {
    element.setAttribute(name, value);
  }
}

/**
 * Grąžina elemento atributą
 * @param {HTMLElement} element - HTML elementas
 * @param {string} name - Atributo pavadinimas
 * @returns {string|null} Atributo reikšmė arba null
 */
export function getAttribute(element, name) {
  return element ? element.getAttribute(name) : null;
}

/**
 * Prideda child elementą į parent elementą
 * @param {HTMLElement} parent - Parent elementas
 * @param {HTMLElement} child - Child elementas
 */
export function appendChild(parent, child) {
  if (parent && child) {
    parent.appendChild(child);
  }
}

/**
 * Pašalina child elementą iš parent elemento
 * @param {HTMLElement} parent - Parent elementas
 * @param {HTMLElement} child - Child elementas
 */
export function removeChild(parent, child) {
  if (parent && child && parent.contains(child)) {
    parent.removeChild(child);
  }
}

/**
 * Išvalo elemento turinį
 * @param {HTMLElement} element - HTML elementas
 */
export function clearElement(element) {
  if (element) {
    element.innerHTML = '';
  }
}

/**
 * Patikrina ar elementas yra matomas
 * @param {HTMLElement} element - HTML elementas
 * @returns {boolean} true jei elementas yra matomas
 */
export function isVisible(element) {
  if (!element) return false;
  
  const style = window.getComputedStyle(element);
  return style.display !== 'none' && 
         style.visibility !== 'hidden' && 
         style.opacity !== '0';
}

/**
 * Patikrina ar elementas yra tuščias
 * @param {HTMLElement} element - HTML elementas
 * @returns {boolean} true jei elementas yra tuščias
 */
export function isEmpty(element) {
  if (!element) return true;
  
  return element.children.length === 0 && 
         element.textContent.trim() === '';
}

/**
 * Grąžina elemento dydžius
 * @param {HTMLElement} element - HTML elementas
 * @returns {Object} Elemento dydžiai
 */
export function getElementSize(element) {
  if (!element) return { width: 0, height: 0 };
  
  return {
    width: element.offsetWidth,
    height: element.offsetHeight
  };
}

/**
 * Patikrina ar elementas yra parent elemento child
 * @param {HTMLElement} parent - Parent elementas
 * @param {HTMLElement} child - Child elementas
 * @returns {boolean} true jei child yra parent child
 */
export function isChildOf(parent, child) {
  if (!parent || !child) return false;
  
  return parent.contains(child);
}
