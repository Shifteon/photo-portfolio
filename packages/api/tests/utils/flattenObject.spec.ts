import { expect, test } from 'vitest'
import { flattenObject } from '../../src/utils/flattenObject';

test('handles a nested object', () => {
  const nestedObject = {
    a: 1,
    b: 2,
    c: {
      d: 3,
      e: 4,
    }
  } as const;

  expect(flattenObject(nestedObject)).toEqual({
    a: 1,
    b: 2,
    d: 3,
    e: 4,
  });
});

test('handles a deeply nested object', () => {
  const deeplyNestedObject = {
    a: 1,
    b: 2,
    c: {
      d: 3,
      e: {
        f: 4,
        g: 5,
      },
    }
  };

  expect(flattenObject(deeplyNestedObject)).toEqual({
    a: 1,
    b: 2,
    d: 3,
    f: 4,
    g: 5,
  });
});
