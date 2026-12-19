import { fireEvent, render, screen } from '@testing-library/react';
import App from './App';

beforeAll(() => {
  // jsdom doesn't implement canvas; ParticleField guards on getContext returning null.
  HTMLCanvasElement.prototype.getContext = jest.fn(() => null);
});

test('renders the ICube materials trade desk', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1, name: /source quality materials/i })).toBeInTheDocument();
  expect(screen.getByRole('heading', { level: 2, name: /buy or sell with/i })).toBeInTheDocument();
  expect(screen.getByRole('button', { name: /confirm buy/i })).toBeInTheDocument();
  expect(screen.getAllByText(/ICube/i).length).toBeGreaterThan(0);
});

test('switching to the sell side shows the net payout action', () => {
  render(<App />);
  fireEvent.click(screen.getByRole('tab', { name: /sell material/i }));
  expect(screen.getByRole('button', { name: /accept offer/i })).toBeInTheDocument();
});
