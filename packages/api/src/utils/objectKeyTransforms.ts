/**
 * Takes an object with string keys in snake case and returns an object with all of those keys in camel case
 *
 * @param obj
 */
export const transformSnakeCaseToCamelCase = (
  obj: Record<string, unknown>,
): Record<string, unknown> => {
  const snakeToCamel = (str: string) =>
    str.replace(/_([a-z])/g, (_, letter) => letter.toUpperCase());

  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [snakeToCamel(key), value]),
  );
};

/**
 * Takes an object with string keys in camel case and returns an object with all of those keys in snake case
 *
 * @param obj
 */
export const transformCamelCaseToSnakeCase = (
  obj: Record<string, unknown>,
): Record<string, unknown> => {
  const camelToSnake = (str: string) =>
    str.replace(/([a-z])([A-Z])/g, "$1_$2").toLowerCase();

  return Object.fromEntries(
    Object.entries(obj).map(([key, value]) => [camelToSnake(key), value]),
  );
};
