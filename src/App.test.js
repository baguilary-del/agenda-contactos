import { render, screen } from '@testing-library/react';
import App from './App';

test('renders agenda de contactos title', () => {
  render(<App />);
  const titleElement = screen.getByText(/Agenda de Contactos/i);
  expect(titleElement).toBeInTheDocument();
});
