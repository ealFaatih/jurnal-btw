export const maxNameLength = 40;
export type NameError = 'required' | 'tooLong';
type NameResult = { name: string; error?: never } | { error: NameError; name?: never };

export function validateName(input: string): NameResult {
  const name = input.trim();
  if (!name.replace(/[\s\u200B-\u200F\u2060]/g, '')) {
    return { error: 'required' };
  }
  // Count Unicode code points so characters outside the BMP count once.
  if (Array.from(name).length > maxNameLength) {
    return { error: 'tooLong' };
  }
  return { name };
}
