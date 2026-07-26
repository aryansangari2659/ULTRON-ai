export function generateChatTitle(text: string) {
  const title = text.trim();

  if (title.length <= 30) {
    return title;
  }

  return title.slice(0, 30) + "...";
}