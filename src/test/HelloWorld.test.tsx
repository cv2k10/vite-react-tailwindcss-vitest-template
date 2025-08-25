import { test, describe, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import HelloWorld from '../HelloWorld';

test('hello world', async () => {
  const user = userEvent.setup();
  render(<HelloWorld name="cv" />);
  expect(screen.getByText('Hello cv x1!')).toBeInTheDocument();

  const button = screen.getByRole('button', { name: 'Increment' });
  await user.click(button);
  expect(screen.getByText('Hello cv x2!')).toBeInTheDocument();
});
