module.exports = {
  hide: jest.fn(() => Promise.resolve()),
  show: jest.fn(() => Promise.resolve()),
  isVisible: jest.fn(() => Promise.resolve(false)),
  getVisibilityStatus: jest.fn(() => Promise.resolve('hidden')),
  useHideAnimation: jest.fn(() => ({
    container: {},
    logo: { source: 0, style: {} },
    brand: { source: 0, style: {} },
  })),
};
