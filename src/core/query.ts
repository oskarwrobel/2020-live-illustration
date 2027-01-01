/**
 * Returns the element matching `selector`. Throws when it is missing: every caller needs it to exist,
 * so a missing element is a bug in the markup, not a case to handle.
 */
export function query<T extends Element = HTMLElement>(selector: string, root: ParentNode = document): T {
  const element = root.querySelector<T>(selector);

  if (!element) {
    throw new Error(`Element not found: ${selector}`);
  }

  return element;
}
