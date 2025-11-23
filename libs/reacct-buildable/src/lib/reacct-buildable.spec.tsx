import { render } from '@testing-library/react';

import NewestNxReacctBuildable from './reacct-buildable';

describe('NewestNxReacctBuildable', () => {
  it('should render successfully', () => {
    const { baseElement } = render(<NewestNxReacctBuildable />);
    expect(baseElement).toBeTruthy();
  });
});
