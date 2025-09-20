/**
 * Truncates text to a specified number of words and adds ellipsis
 * @param text - The text to truncate
 * @param wordLimit - Maximum number of words to keep
 * @returns Truncated text with ellipsis if needed
 */
export function truncateWords(text: string, wordLimit: number): string {
  if (!text) return '';
  
  const words = text.trim().split(/\s+/);
  
  if (words.length <= wordLimit) {
    return text;
  }
  
  return words.slice(0, wordLimit).join(' ') + '...';
}

/**
 * Truncates text to a specified number of characters and adds ellipsis
 * @param text - The text to truncate
 * @param charLimit - Maximum number of characters to keep
 * @returns Truncated text with ellipsis if needed
 */
export function truncateChars(text: string, charLimit: number): string {
  if (!text) return '';
  
  if (text.length <= charLimit) {
    return text;
  }
  
  return text.slice(0, charLimit) + '...';
}
