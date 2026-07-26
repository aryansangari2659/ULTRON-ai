import jsPDF from "jspdf";
import type { Message } from "../types/message";

export function exportAsText(messages: Message[]) {
  const text = messages
    .map(
      (message) =>
        `${message.sender.toUpperCase()}:\n${message.text}\n`
    )
    .join("\n");

  const blob = new Blob([text], {
    type: "text/plain",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "chat.txt";

  a.click();

  URL.revokeObjectURL(url);
}

export function exportAsMarkdown(
  messages: Message[]
) {
  const markdown = messages
    .map((message) => {
      return `## ${message.sender.toUpperCase()}\n\n${message.text}`;
    })
    .join("\n\n---\n\n");

  const blob = new Blob([markdown], {
    type: "text/markdown",
  });

  const url = URL.createObjectURL(blob);

  const a = document.createElement("a");

  a.href = url;
  a.download = "chat.md";

  a.click();

  URL.revokeObjectURL(url);
}

export function exportAsPDF(messages: Message[]) {
  const pdf = new jsPDF();

  let y = 20;

  pdf.setFontSize(18);
  pdf.text("ULTRON AI Chat", 20, y);

  y += 15;

  pdf.setFontSize(12);

  messages.forEach((message) => {
    const lines = pdf.splitTextToSize(
      `${message.sender.toUpperCase()}:\n${message.text}`,
      170
    );

    pdf.text(lines, 20, y);

    y += lines.length * 7 + 8;

    if (y > 270) {
      pdf.addPage();
      y = 20;
    }
  });

  pdf.save("chat.pdf");
}