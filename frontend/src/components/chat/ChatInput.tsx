import { useState, useRef, useEffect } from "react";
import { Mic, Send, Paperclip, X } from "lucide-react";

import { uploadFile } from "../../services/fileService";
import useSpeechRecognition from "../../hooks/useSpeechRecognition";

type ChatInputProps = {
  onSend: (message: string) => void;
  isLoading: boolean;
  setDocumentText: React.Dispatch<React.SetStateAction<string>>;
};

function ChatInput({
  onSend,
  isLoading,
  setDocumentText,
}: ChatInputProps) {
  const [input, setInput] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
  isListening,
  startListening,
  stopListening,
} = useSpeechRecognition(
  (text) => {
    setInput(text);
  },
  () => {
    // Auto-send after speech recognition ends
    setTimeout(() => {
      if (textareaRef.current?.value.trim()) {
        handleSend();
      }
    }, 200);
  }
);

  useEffect(() => {
    if (!textareaRef.current) return;

    textareaRef.current.style.height = "auto";
    textareaRef.current.style.height =
      textareaRef.current.scrollHeight + "px";
  }, [input]);

  async function processFile(file: File) {
    setSelectedFile(file);

    try {
      const result = await uploadFile(file);

      setDocumentText(result.text);

      console.log(result);
    } catch (error) {
      console.error(error);
    }
  }

  async function handleFileSelect(
    event: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = event.target.files?.[0];

    if (!file) return;

    await processFile(file);
  }

  function handleDragOver(
    event: React.DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();
    setIsDragging(true);
  }

  function handleDragLeave(
    event: React.DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();
    setIsDragging(false);
  }

  async function handleDrop(
    event: React.DragEvent<HTMLDivElement>
  ) {
    event.preventDefault();

    setIsDragging(false);

    const file = event.dataTransfer.files?.[0];

    if (!file) return;

    await processFile(file);
  }

  function removeFile() {
    setSelectedFile(null);
    setDocumentText("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  function handleSend() {
    if (isLoading) return;

    if (input.trim() === "") return;

    onSend(input);

    setInput("");

    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  }

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLTextAreaElement>
  ) {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      handleSend();
    }
  }

  return (
    <div
      className={`chat-input ${
        isDragging ? "drag-active" : ""
      }`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <input
        ref={fileInputRef}
        type="file"
        hidden
        accept=".pdf,.doc,.docx,.txt"
        onChange={handleFileSelect}
      />

      {selectedFile && (
        <div className="selected-file">
          <div className="file-info">
            <span>📄 {selectedFile.name}</span>

            <small>
              {(selectedFile.size / 1024).toFixed(1)} KB
            </small>
          </div>

          <X
            size={18}
            className="remove-file"
            onClick={removeFile}
          />
        </div>
      )}

      <textarea
        ref={textareaRef}
        placeholder="Ask ULTRON anything..."
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        disabled={isLoading}
      />

      {isListening && (
        <small
          style={{
            color: "#ef4444",
            display: "block",
            marginBottom: "8px",
          }}
        >
          🎤 Listening...
        </small>
      )}

      <Paperclip
        onClick={() => {
          if (!isLoading) {
            fileInputRef.current?.click();
          }
        }}
        style={{
          cursor: isLoading ? "not-allowed" : "pointer",
          opacity: isLoading ? 0.5 : 1,
        }}
      />

      <Mic
        onClick={() => {
          if (isLoading) return;

          if (isListening) {
            stopListening();
          } else {
            startListening();
          }
        }}
        style={{
          cursor: isLoading ? "not-allowed" : "pointer",
          color: isListening ? "#ef4444" : "inherit",
          opacity: isLoading ? 0.5 : 1,
        }}
      />

      <Send
        onClick={isLoading ? undefined : handleSend}
        style={{
          cursor: isLoading ? "not-allowed" : "pointer",
          opacity: isLoading ? 0.5 : 1,
        }}
      />
    </div>
  );
}

export default ChatInput;