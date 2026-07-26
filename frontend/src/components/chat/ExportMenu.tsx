import {
  exportAsPDF,
  exportAsMarkdown,
  exportAsText,
} from "../../services/exportService";

import type { Message } from "../../types/message";

type Props = {
  messages: Message[];
};

function ExportMenu({ messages }: Props) {
  return (
    <div className="export-menu">
      <button
        onClick={() => exportAsPDF(messages)}
      >
        Export PDF
      </button>

      <button
        onClick={() =>
          exportAsMarkdown(messages)
        }
      >
        Export Markdown
      </button>

      <button
        onClick={() => exportAsText(messages)}
      >
        Export TXT
      </button>
    </div>
  );
}

export default ExportMenu;