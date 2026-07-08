import { vi } from 'vitest';

global.localStorage = {
  clear: vi.fn(),
  getItem: vi.fn(() => null),
  setItem: vi.fn(),
  removeItem: vi.fn(),
};