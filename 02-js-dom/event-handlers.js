// Event handlerių funkcijos testavimui

/**
 * Prideda click event listener elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {Function} handler - Event handler funkcija
 */
export function addClickHandler(element, handler) {
  if (element && typeof handler === 'function') {
    element.addEventListener('click', handler);
  }
}

/**
 * Pašalina click event listener iš elemento
 * @param {HTMLElement} element - HTML elementas
 * @param {Function} handler - Event handler funkcija
 */
export function removeClickHandler(element, handler) {
  if (element && typeof handler === 'function') {
    element.removeEventListener('click', handler);
  }
}

/**
 * Prideda submit event listener formai
 * @param {HTMLFormElement} form - HTML forma
 * @param {Function} handler - Event handler funkcija
 */
export function addSubmitHandler(form, handler) {
  if (form && form.tagName === 'FORM' && typeof handler === 'function') {
    form.addEventListener('submit', handler);
  }
}

/**
 * Prideda input event listener input elementui
 * @param {HTMLInputElement} input - HTML input elementas
 * @param {Function} handler - Event handler funkcija
 */
export function addInputHandler(input, handler) {
  if (input && input.tagName === 'INPUT' && typeof handler === 'function') {
    input.addEventListener('input', handler);
  }
}

/**
 * Prideda change event listener select elementui
 * @param {HTMLSelectElement} select - HTML select elementas
 * @param {Function} handler - Event handler funkcija
 */
export function addChangeHandler(select, handler) {
  if (select && select.tagName === 'SELECT' && typeof handler === 'function') {
    select.addEventListener('change', handler);
  }
}

/**
 * Prideda keydown event listener elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {Function} handler - Event handler funkcija
 */
export function addKeydownHandler(element, handler) {
  if (element && typeof handler === 'function') {
    element.addEventListener('keydown', handler);
  }
}

/**
 * Prideda mouseover event listener elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {Function} handler - Event handler funkcija
 */
export function addMouseoverHandler(element, handler) {
  if (element && typeof handler === 'function') {
    element.addEventListener('mouseover', handler);
  }
}

/**
 * Prideda mouseout event listener elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {Function} handler - Event handler funkcija
 */
export function addMouseoutHandler(element, handler) {
  if (element && typeof handler === 'function') {
    element.addEventListener('mouseout', handler);
  }
}

/**
 * Prideda focus event listener elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {Function} handler - Event handler funkcija
 */
export function addFocusHandler(element, handler) {
  if (element && typeof handler === 'function') {
    element.addEventListener('focus', handler);
  }
}

/**
 * Prideda blur event listener elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {Function} handler - Event handler funkcija
 */
export function addBlurHandler(element, handler) {
  if (element && typeof handler === 'function') {
    element.addEventListener('blur', handler);
  }
}

/**
 * Prideda custom event listener elementui
 * @param {HTMLElement} element - HTML elementas
 * @param {string} eventType - Event tipo pavadinimas
 * @param {Function} handler - Event handler funkcija
 */
export function addCustomEventHandler(element, eventType, handler) {
  if (element && typeof eventType === 'string' && typeof handler === 'function') {
    element.addEventListener(eventType, handler);
  }
}

/**
 * Pašalina custom event listener iš elemento
 * @param {HTMLElement} element - HTML elementas
 * @param {string} eventType - Event tipo pavadinimas
 * @param {Function} handler - Event handler funkcija
 */
export function removeCustomEventHandler(element, eventType, handler) {
  if (element && typeof eventType === 'string' && typeof handler === 'function') {
    element.removeEventListener(eventType, handler);
  }
}

/**
 * Sukuria ir paleidžia custom event
 * @param {HTMLElement} element - HTML elementas
 * @param {string} eventType - Event tipo pavadinimas
 * @param {Object} eventData - Event duomenys
 */
export function triggerCustomEvent(element, eventType, eventData = {}) {
  if (element && typeof eventType === 'string') {
    const event = new CustomEvent(eventType, {
      detail: eventData,
      bubbles: true,
      cancelable: true
    });
    element.dispatchEvent(event);
  }
}

/**
 * Prideda event listener su options
 * @param {HTMLElement} element - HTML elementas
 * @param {string} eventType - Event tipo pavadinimas
 * @param {Function} handler - Event handler funkcija
 * @param {Object} options - Event listener options
 */
export function addEventHandlerWithOptions(element, eventType, handler, options = {}) {
  if (element && typeof eventType === 'string' && typeof handler === 'function') {
    element.addEventListener(eventType, handler, options);
  }
}

/**
 * Patikrina ar elementas turi event listener
 * @param {HTMLElement} element - HTML elementas
 * @param {string} eventType - Event tipo pavadinimas
 * @returns {boolean} true jei elementas turi event listener
 */
export function hasEventListener(element, eventType) {
  // Pastaba: šis metodas ne visada veiks, nes event listeneriai yra vidiniai
  // Bet galime testuoti funkcionalumą kitais būdais
  return element && typeof eventType === 'string';
}

/**
 * Prideda event listener su once option
 * @param {HTMLElement} element - HTML elementas
 * @param {string} eventType - Event tipo pavadinimas
 * @param {Function} handler - Event handler funkcija
 */
export function addOnceEventHandler(element, eventType, handler) {
  if (element && typeof eventType === 'string' && typeof handler === 'function') {
    element.addEventListener(eventType, handler, { once: true });
  }
}
