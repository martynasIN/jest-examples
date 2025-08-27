# Jest Unit Testing Pamoka

Ši pamoka apima Jest unit testing trijose srityse:

## 📁 Pamokos struktūra

```
unit-testing/
├── 01-basics/          # Pagrindiniai Jest testai
├── 02-js-dom/          # JavaScript DOM testavimas
├── 03-react/            # React komponentų testavimas
├── package.json         # Projektų priklausomybės
└── README.md           # Ši failas
```

## 🚀 Kaip pradėti

1. **Įdiegti priklausomybes:**
   ```bash
   npm install
   ```

2. **Paleisti testus:**
   ```bash
   # Visi testai
   npm test
   
   # Konkretaus aplanko testai
   npm test 01-basics
   npm test 02-js-dom
   npm test 03-react
   
   # Testai su stebėjimu
   npm run test:watch
   ```

## 📚 Pamokos turinys

### 01-basics - Pagrindiniai Jest testai
- Funkcijų testavimas
- Objektų ir masyvų testavimas
- Async funkcijų testavimas
- Mock funkcijų naudojimas

### 02-js-dom - JavaScript DOM testavimas
- DOM elementų testavimas
- Event handlerių testavimas
- DOM manipuliacijos testavimas

### 03-react - React komponentų testavimas
- Komponentų renderinimo testavimas
- Props ir state testavimas
- Event handlerių testavimas React komponentuose

## 🛠️ Naudojami įrankiai

- **Jest** - Unit testing framework
- **@testing-library/react** - React komponentų testavimui
- **@testing-library/jest-dom** - Papildomi Jest matchers DOM elementams
- **jsdom** - DOM aplinka testavimui

## 📖 Papildomi resursai

- [Jest dokumentacija](https://jestjs.io/)
- [Testing Library dokumentacija](https://testing-library.com/)
- [React Testing dokumentacija](https://reactjs.org/docs/testing.html)
