import { render } from '@testing-library/react';

import NewestNxUi from './ui';

describe('NewestNxUi', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<NewestNxUi />);
    expect(baseElement).toBeTruthy();
  });
});
