import { render } from '@testing-library/react';
import App from './app';

describe('App', () => {
  it('muestra el estimador de PliegoSmart', () => {
    const { getByRole, getByText } = render(<App />);
    expect(
      getByRole('heading', {
        name: /Entiende tu consumo antes de que llegue la planilla/i,
      }),
    ).toBeTruthy();
    expect(getByText(/Calcular estimación/i)).toBeTruthy();
  });
});
