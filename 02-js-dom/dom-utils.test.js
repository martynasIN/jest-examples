import {
  createElement, addClass, removeClass, hasClass, setStyle, getStyle,
  setAttribute, getAttribute, appendChild, removeChild, clearElement,
  isVisible, isEmpty, getElementSize, isChildOf
} from './dom-utils.js';

// Testų grupė DOM utility funkcijoms
describe('DOM utility funkcijos', () => {
  
  // Prieš kiekvieną testą sukuriame test DOM
  let testContainer;
  
  beforeEach(() => {
    testContainer = document.createElement('div');
    testContainer.id = 'test-container';
    document.body.appendChild(testContainer);
  });

  afterEach(() => {
    if (testContainer && testContainer.parentNode) {
      testContainer.parentNode.removeChild(testContainer);
    }
  });

  // Elemento kūrimo testai
  describe('createElement()', () => {
    test('turėtų sukurti elementą su tag name', () => {
      const element = createElement('div');
      
      expect(element.tagName.toLowerCase()).toBe('div');
      expect(element).toBeInstanceOf(HTMLDivElement);
    });

    test('turėtų sukurti elementą su atributais', () => {
      const attributes = { id: 'test', class: 'test-class' };
      const element = createElement('span', attributes);
      
      expect(element.getAttribute('id')).toBe('test');
      expect(element.getAttribute('class')).toBe('test-class');
    });

    test('turėtų sukurti elementą su tekstiniu turiniu', () => {
      const element = createElement('p', {}, 'Test tekstas');
      
      expect(element.textContent).toBe('Test tekstas');
    });

    test('turėtų sukurti elementą su visais parametrais', () => {
      const attributes = { id: 'test', 'data-test': 'value' };
      const element = createElement('button', attributes, 'Mygtukas');
      
      expect(element.tagName.toLowerCase()).toBe('button');
      expect(element.getAttribute('id')).toBe('test');
      expect(element.getAttribute('data-test')).toBe('value');
      expect(element.textContent).toBe('Mygtukas');
    });
  });

  // Klasės valdymo testai
  describe('Klasės valdymas', () => {
    let testElement;

    beforeEach(() => {
      testElement = document.createElement('div');
    });

    describe('addClass()', () => {
      test('turėtų pridėti klasę elementui', () => {
        addClass(testElement, 'test-class');
        
        expect(testElement.classList.contains('test-class')).toBe(true);
      });

      test('turėtų pridėti kelias klases', () => {
        addClass(testElement, 'class1');
        addClass(testElement, 'class2');
        
        expect(testElement.classList.contains('class1')).toBe(true);
        expect(testElement.classList.contains('class2')).toBe(true);
      });

      test('turėtų veikti su null elementu', () => {
        expect(() => addClass(null, 'test-class')).not.toThrow();
      });
    });

    describe('removeClass()', () => {
      test('turėtų pašalinti klasę iš elemento', () => {
        testElement.classList.add('test-class');
        removeClass(testElement, 'test-class');
        
        expect(testElement.classList.contains('test-class')).toBe(false);
      });

      test('turėtų veikti su null elementu', () => {
        expect(() => removeClass(null, 'test-class')).not.toThrow();
      });
    });

    describe('hasClass()', () => {
      test('turėtų grąžinti true, jei elementas turi klasę', () => {
        testElement.classList.add('test-class');
        
        expect(hasClass(testElement, 'test-class')).toBe(true);
      });

      test('turėtų grąžinti false, jei elementas neturi klasės', () => {
        expect(hasClass(testElement, 'test-class')).toBe(false);
      });

      test('turėtų grąžinti false su null elementu', () => {
        expect(hasClass(null, 'test-class')).toBe(false);
      });
    });
  });

  // Stilių valdymo testai
  describe('Stilių valdymas', () => {
    let testElement;

    beforeEach(() => {
      testElement = document.createElement('div');
    });

    describe('setStyle()', () => {
      test('turėtų nustatyti elemento stilių', () => {
        setStyle(testElement, 'backgroundColor', 'red');
        
        expect(testElement.style.backgroundColor).toBe('red');
      });

      test('turėtų nustatyti kelis stilius', () => {
        setStyle(testElement, 'color', 'blue');
        setStyle(testElement, 'fontSize', '16px');
        
        expect(testElement.style.color).toBe('blue');
        expect(testElement.style.fontSize).toBe('16px');
      });

      test('turėtų veikti su null elementu', () => {
        expect(() => setStyle(null, 'color', 'red')).not.toThrow();
      });
    });

    describe('getStyle()', () => {
      test('turėtų grąžinti elemento stilių', () => {
        testElement.style.color = 'green';
        
        expect(getStyle(testElement, 'color')).toBe('green');
      });

      test('turėtų grąžinti tuščią eilutę neegzistuojančiam stiliui', () => {
        expect(getStyle(testElement, 'nonexistent')).toBe('');
      });

      test('turėtų grąžinti tuščią eilutę su null elementu', () => {
        expect(getStyle(null, 'color')).toBe('');
      });
    });
  });

  // Atributų valdymo testai
  describe('Atributų valdymas', () => {
    let testElement;

    beforeEach(() => {
      testElement = document.createElement('div');
    });

    describe('setAttribute()', () => {
      test('turėtų nustatyti elemento atributą', () => {
        setAttribute(testElement, 'data-test', 'value');
        
        expect(testElement.getAttribute('data-test')).toBe('value');
      });

      test('turėtų nustatyti kelis atributus', () => {
        setAttribute(testElement, 'id', 'test-id');
        setAttribute(testElement, 'title', 'Test title');
        
        expect(testElement.getAttribute('id')).toBe('test-id');
        expect(testElement.getAttribute('title')).toBe('Test title');
      });

      test('turėtų veikti su null elementu', () => {
        expect(() => setAttribute(null, 'id', 'test')).not.toThrow();
      });
    });

    describe('getAttribute()', () => {
      test('turėtų grąžinti elemento atributą', () => {
        testElement.setAttribute('data-test', 'test-value');
        
        expect(getAttribute(testElement, 'data-test')).toBe('test-value');
      });

      test('turėtų grąžinti null neegzistuojančiam atributui', () => {
        expect(getAttribute(testElement, 'nonexistent')).toBeNull();
      });

      test('turėtų grąžinti null su null elementu', () => {
        expect(getAttribute(null, 'id')).toBeNull();
      });
    });
  });

  // DOM manipuliacijos testai
  describe('DOM manipuliacija', () => {
    let parentElement;
    let childElement;

    beforeEach(() => {
      parentElement = document.createElement('div');
      childElement = document.createElement('span');
    });

    describe('appendChild()', () => {
      test('turėtų pridėti child elementą į parent elementą', () => {
        appendChild(parentElement, childElement);
        
        expect(parentElement.contains(childElement)).toBe(true);
        expect(parentElement.children.length).toBe(1);
      });

      test('turėtų veikti su null elementais', () => {
        expect(() => appendChild(null, childElement)).not.toThrow();
        expect(() => appendChild(parentElement, null)).not.toThrow();
      });
    });

    describe('removeChild()', () => {
      test('turėtų pašalinti child elementą iš parent elemento', () => {
        parentElement.appendChild(childElement);
        removeChild(parentElement, childElement);
        
        expect(parentElement.contains(childElement)).toBe(false);
        expect(parentElement.children.length).toBe(0);
      });

      test('turėtų veikti su null elementais', () => {
        expect(() => removeChild(null, childElement)).not.toThrow();
        expect(() => removeChild(parentElement, null)).not.toThrow();
      });
    });

    describe('clearElement()', () => {
      test('turėtų išvalyti elemento turinį', () => {
        parentElement.innerHTML = '<span>Test</span><p>Content</p>';
        clearElement(parentElement);
        
        expect(parentElement.innerHTML).toBe('');
        expect(parentElement.children.length).toBe(0);
      });

      test('turėtų veikti su null elementu', () => {
        expect(() => clearElement(null)).not.toThrow();
      });
    });
  });

  // Elemento būsenos testai
  describe('Elemento būsena', () => {
    let testElement;

    beforeEach(() => {
      testElement = document.createElement('div');
      testContainer.appendChild(testElement);
    });

    describe('isVisible()', () => {
      test('turėtų grąžinti true matomam elementui', () => {
        expect(isVisible(testElement)).toBe(true);
      });

      test('turėtų grąžinti false su null elementu', () => {
        expect(isVisible(null)).toBe(false);
      });
    });

    describe('isEmpty()', () => {
      test('turėtų grąžinti true tuščiam elementui', () => {
        expect(isEmpty(testElement)).toBe(true);
      });

      test('turėtų grąžinti false elementui su turiniu', () => {
        testElement.textContent = 'Test content';
        expect(isEmpty(testElement)).toBe(false);
      });

      test('turėtų grąžinti false elementui su child elementais', () => {
        const child = document.createElement('span');
        testElement.appendChild(child);
        expect(isEmpty(testElement)).toBe(false);
      });

      test('turėtų grąžinti true su null elementu', () => {
        expect(isEmpty(null)).toBe(true);
      });
    });

    describe('getElementSize()', () => {
      test('turėtų grąžinti elemento dydžius', () => {
        const size = getElementSize(testElement);
        
        expect(size).toHaveProperty('width');
        expect(size).toHaveProperty('height');
        expect(typeof size.width).toBe('number');
        expect(typeof size.height).toBe('number');
      });

      test('turėtų grąžinti 0 su null elementu', () => {
        const size = getElementSize(null);
        
        expect(size.width).toBe(0);
        expect(size.height).toBe(0);
      });
    });

    describe('isChildOf()', () => {
      test('turėtų grąžinti true, jei child yra parent child', () => {
        parentElement.appendChild(childElement);
        
        expect(isChildOf(parentElement, childElement)).toBe(true);
      });

      test('turėtų grąžinti false, jei child nėra parent child', () => {
        expect(isChildOf(parentElement, childElement)).toBe(false);
      });

      test('turėtų grąžinti false su null elementais', () => {
        expect(isChildOf(null, childElement)).toBe(false);
        expect(isChildOf(parentElement, null)).toBe(false);
      });
    });
  });

  // Integraciniai testai
  describe('Integraciniai testai', () => {
    test('turėtų sukurti ir manipuluoti elementą', () => {
      // Sukuriame elementą
      const element = createElement('div', { id: 'test', class: 'container' }, 'Pradinis tekstas');
      
      // Pridedame į DOM
      appendChild(testContainer, element);
      
      // Patikriname ar elementas yra DOM
      expect(testContainer.contains(element)).toBe(true);
      expect(element.textContent).toBe('Pradinis tekstas');
      
      // Pakeičiame stilių
      setStyle(element, 'backgroundColor', 'yellow');
      expect(getStyle(element, 'backgroundColor')).toBe('yellow');
      
      // Pridedame klasę
      addClass(element, 'highlight');
      expect(hasClass(element, 'highlight')).toBe(true);
      
      // Pakeičiame tekstą
      element.textContent = 'Atnaujintas tekstas';
      expect(element.textContent).toBe('Atnaujintas tekstas');
      
      // Pašaliname elementą
      removeChild(testContainer, element);
      expect(testContainer.contains(element)).toBe(false);
    });
  });
});
