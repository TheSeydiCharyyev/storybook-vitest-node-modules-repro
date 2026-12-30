import { expect } from 'storybook/test';
import { Button } from './Button.js';

export default { title: 'DS/Button', component: Button, args: { label: 'From the package' } };

// This test fails on purpose, so it is easy to see if Vitest runs it.
export const Primary = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole('button')).toHaveTextContent('Wrong text');
  },
};
