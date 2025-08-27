import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Button from './Button';

// Testų grupė Button komponentui
describe('Button komponentas', () => {
  
  // Renderinimo testai
  describe('Renderinimas', () => {
    test('turėtų renderintis su tekstu', () => {
      render(<Button>Mygtukas</Button>);
      
      expect(screen.getByRole('button', { name: 'Mygtukas' })).toBeInTheDocument();
    });

    test('turėtų renderintis su default props', () => {
      render(<Button>Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn', 'btn-primary', 'btn-md');
      expect(button).not.toHaveClass('btn-disabled');
      expect(button).toHaveAttribute('type', 'button');
    });

    test('turėtų renderintis su custom className', () => {
      render(<Button className="custom-class">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('custom-class');
    });
  });

  // Props testai
  describe('Props', () => {
    test('turėtų naudoti primary variantą', () => {
      render(<Button variant="primary">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-primary');
    });

    test('turėtų naudoti secondary variantą', () => {
      render(<Button variant="secondary">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-secondary');
    });

    test('turėtų naudoti success variantą', () => {
      render(<Button variant="success">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-success');
    });

    test('turėtų naudoti danger variantą', () => {
      render(<Button variant="danger">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-danger');
    });

    test('turėtų naudoti warning variantą', () => {
      render(<Button variant="warning">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-warning');
    });

    test('turėtų naudoti info variantą', () => {
      render(<Button variant="info">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-info');
    });

    test('turėtų naudoti small dydį', () => {
      render(<Button size="small">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-sm');
    });

    test('turėtų naudoti medium dydį', () => {
      render(<Button size="medium">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-md');
    });

    test('turėtų naudoti large dydį', () => {
      render(<Button size="large">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn-lg');
    });

    test('turėtų būti disabled', () => {
      render(<Button disabled>Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toBeDisabled();
      expect(button).toHaveClass('btn-disabled');
    });

    test('turėtų naudoti custom type', () => {
      render(<Button type="submit">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveAttribute('type', 'submit');
    });

    test('turėtų perduoti papildomus props', () => {
      render(<Button data-testid="custom-button" aria-label="Custom">Test</Button>);
      
      const button = screen.getByTestId('custom-button');
      expect(button).toHaveAttribute('aria-label', 'Custom');
    });
  });

  // Event testai
  describe('Event handleriai', () => {
    test('turėtų iškviesti onClick funkciją', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Test</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('turėtų perduoti event objektą onClick funkcijai', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick}>Test</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      
      expect(handleClick).toHaveBeenCalledWith(expect.any(Object));
    });

    test('neturėtų iškviesti onClick funkciją, kai disabled', () => {
      const handleClick = jest.fn();
      render(<Button onClick={handleClick} disabled>Test</Button>);
      
      const button = screen.getByRole('button');
      fireEvent.click(button);
      
      expect(handleClick).not.toHaveBeenCalled();
    });

    test('neturėtų iškviesti onClick funkciją be onClick prop', () => {
      render(<Button>Test</Button>);
      
      const button = screen.getByRole('button');
      expect(() => fireEvent.click(button)).not.toThrow();
    });
  });

  // Integraciniai testai
  describe('Integraciniai testai', () => {
    test('turėtų veikti su visais props kartu', () => {
      const handleClick = jest.fn();
      render(
        <Button
          variant="success"
          size="large"
          disabled={false}
          type="submit"
          className="custom-class"
          onClick={handleClick}
          data-testid="full-button"
        >
          Pilnas mygtukas
        </Button>
      );
      
      const button = screen.getByTestId('full-button');
      
      // Patikriname klases
      expect(button).toHaveClass('btn', 'btn-success', 'btn-lg', 'custom-class');
      expect(button).not.toHaveClass('btn-disabled');
      
      // Patikriname atributus
      expect(button).toHaveAttribute('type', 'submit');
      expect(button).not.toBeDisabled();
      
      // Patikriname tekstą
      expect(button).toHaveTextContent('Pilnas mygtukas');
      
      // Patikriname event handler
      fireEvent.click(button);
      expect(handleClick).toHaveBeenCalledTimes(1);
    });

    test('turėtų veikti su disabled state', () => {
      const handleClick = jest.fn();
      render(
        <Button
          variant="danger"
          size="small"
          disabled={true}
          onClick={handleClick}
        >
          Išjungtas mygtukas
        </Button>
      );
      
      const button = screen.getByRole('button');
      
      // Patikriname klases
      expect(button).toHaveClass('btn', 'btn-danger', 'btn-sm', 'btn-disabled');
      
      // Patikriname atributus
      expect(button).toBeDisabled();
      
      // Patikriname event handler
      fireEvent.click(button);
      expect(handleClick).not.toHaveBeenCalled();
    });
  });

  // Edge cases
  describe('Edge cases', () => {
    test('turėtų veikti su tuščiu children', () => {
      render(<Button />);
      
      const button = screen.getByRole('button');
      expect(button).toBeInTheDocument();
      expect(button).toHaveTextContent('');
    });

    test('turėtų veikti su neteisingais variant ir size props', () => {
      render(<Button variant="invalid" size="invalid">Test</Button>);
      
      const button = screen.getByRole('button');
      expect(button).toHaveClass('btn', 'btn-primary', 'btn-md');
    });

    test('turėtų veikti su null onClick', () => {
      render(<Button onClick={null}>Test</Button>);
      
      const button = screen.getByRole('button');
      expect(() => fireEvent.click(button)).not.toThrow();
    });
  });
});
