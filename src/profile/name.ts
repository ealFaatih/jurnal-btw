export const maxNameLength = 40;
export type NameError = 'required' | 'tooLong' | 'invalid';
export type NameResult = { name: string; error?: never } | { error: NameError; name?: never };

export function validateName(input: string): NameResult {
  const name = input.trim();
  // Reject embedded NUL and unpaired UTF-16 surrogates before passing text to SQLite.
  if (name.includes(String.fromCharCode(0)) || /[\uD800-\uDFFF]/u.test(name)) {
    return { error: 'invalid' };
  }
  if (!name.replace(/[\s\u200B-\u200F\u2060]/g, '')) {
    return { error: 'required' };
  }
  // Count Unicode code points so characters outside the BMP count once.
  if (Array.from(name).length > maxNameLength) {
    return { error: 'tooLong' };
  }
  return { name };
}
