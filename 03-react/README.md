# 03-react - React komponentų testavimas

Šiame skyriuje išmoksite kaip testuoti React komponentus naudojant Jest ir React Testing Library.

## 📚 Kas bus išmokta

- React komponentų renderinimo testavimas
- Props ir state testavimas
- Event handlerių testavimas React komponentuose
- Custom hooks testavimas
- Mock komponentų naudojimas
- Snapshot testing
- Integration testing React komponentuose

## 🚀 Kaip paleisti testus

```bash
npm test 03-react
npm run test:watch 03-react
```

## 📁 Failų struktūra

- `components/` - React komponentai testavimui
- `hooks/` - Custom hooks testavimui
- `utils/` - React utility funkcijos
- `*.test.js` - Atitinkami testų failai

## 🛠️ Naudojami įrankiai

- **Jest** - Unit testing framework
- **@testing-library/react** - React komponentų testavimui
- **@testing-library/jest-dom** - Papildomi Jest matchers DOM elementams
- **@testing-library/user-event** - User event simulavimui
- **jsdom** - DOM aplinka testavimui

## 📖 Pagrindiniai konceptai

- **Render testing** - Ar komponentas renderinasi teisingai
- **Props testing** - Ar komponentas teisingai naudoja props
- **State testing** - Ar komponento state keičiasi teisingai
- **Event testing** - Ar event handleriai veikia teisingai
- **Integration testing** - Ar komponentai tarpusavyje veikia teisingai
