export type task = [{ text: string; keywords: string[] }];

const escapeRegExp = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

export const getTasksTextWithHighlightedKeyword = (text: string, keyword: string[] | []) => {
  if (keyword.length > 0) {
    const regex = new RegExp(`\\b(${keyword.map(escapeRegExp).join("|")})\\b`, "gi");
    return text.replace(regex, match => `<span class="text-AAsecondary">${match}</span>`);
  }
  return text;
};
