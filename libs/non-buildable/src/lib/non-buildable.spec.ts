import { nonBuildable } from './non-buildable.js';

describe('nonBuildable', () => {
  it('should work', () => {
    expect(nonBuildable()).toEqual('non-buildable');
  });
});
