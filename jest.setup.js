// Jest setup file - importuojame papildomus DOM matchers
import '@testing-library/jest-dom';

// Papildomi globalūs testai
global.console = {
  ...console,
  // Ignoruojame console.log testuose
  log: jest.fn(),
  debug: jest.fn(),
  info: jest.fn(),
  warn: jest.fn(),
  error: jest.fn(),
};
