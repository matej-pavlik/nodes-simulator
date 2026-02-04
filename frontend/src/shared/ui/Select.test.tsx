import { describe, expect, test, vi } from 'vitest';
import { render } from '#test/utils';
import Select from './Select';

describe('<Select />', () => {
  test('Correct visibility and selection', async () => {
    const onChange = vi.fn();
    const options = [
      { label: 'Option 1', value: 'option1' },
      { label: 'Option 2', value: 'option2' },
      { label: 'Option 3', value: 'option3' },
    ];
    const expectedCalls = ['option3', 'option1'];
    const { getByRole } = await render(<Select options={options} onChange={onChange} />);

    await expect.element(getByRole('combobox')).toBeVisible();

    await getByRole('combobox').selectOptions('option3');
    await getByRole('combobox').selectOptions('option1');

    expect(onChange.mock.calls.flat()).toEqual(expectedCalls);
  });

  test('Aria label works', async () => {
    const options = [{ label: 'Option 1', value: 'option1' }];
    const ariaLabel = 'Aria label for select';
    const { getByRole } = await render(<Select aria-label={ariaLabel} options={options} />);

    await expect.element(getByRole('combobox', { name: 'Aria label for select' })).toBeVisible();
  });
});
