import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

globalThis.jest = { advanceTimersByTime: (ms) => vi.advanceTimersByTime(ms) };