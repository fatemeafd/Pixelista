
import { normalizeText } from "./normalizeText";

export function matchesSearch(
  text: string,
  query: string
): boolean {
  const normalizedText = normalizeText(text);
  const normalizedQuery = normalizeText(query);
  const words = normalizedQuery.split(" ").filter(Boolean);

  const compactText = normalizedText.replace(/\s/g, "");
  const compactQuery = normalizedQuery.replace(/\s/g, "");

  return (
    words.every((word) => normalizedText.includes(word)) ||
    compactText.includes(compactQuery)
  );
}
