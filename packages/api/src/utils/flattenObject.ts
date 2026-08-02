export const flattenObject = (object: {}): {} => {
  const traverseObject = (object: {}): [string, unknown][] => {
    return Object.entries(object).map((val) => [val]).reduce((acc, curr) => {
      if (curr[0][1] && typeof curr[0][1] === 'object') {
        return acc.concat(traverseObject(curr[0][1]));
      }
      return acc.concat(curr);
    })
  }

  return Object.fromEntries(traverseObject(object));
}
