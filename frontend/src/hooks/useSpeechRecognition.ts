import { useEffect, useRef, useState } from "react";

declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

export default function useSpeechRecognition(
  onResult: (text: string) => void,
  onEnd?: () => void
) {
  const [isListening, setIsListening] = useState(false);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition ||
      window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      console.warn("Speech Recognition is not supported. - useSpeechRecognition.ts:24");
      return;
    }

    const recognition = new SpeechRecognition();

    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onstart = () => {
      setIsListening(true);
    };

    recognition.onend = () => {
      setIsListening(false);
      
      if (onEnd) {
        onEnd();
      }
    };

    recognition.onresult = (event: any) => {
      let transcript = "";

      for (
        let i = event.resultIndex;
        i < event.results.length;
        i++
      ) {
        if (event.results[i].isFinal) {
        transcript += event.results[i][0].transcript;
      }
    }
    if (transcript) {
      onResult(transcript);
    }
  };

    recognition.onerror = (event: any) => {
      console.error("Speech Recognition Error: - useSpeechRecognition.ts:64", event);

    alert(
      `Speech Error:
  Error: ${event.error}
  Message: ${event.message ?? "No message"}`
    );

    setIsListening(false);
};

    recognitionRef.current = recognition;
  }, [onResult,onEnd]);

  function startListening() {
    try {
      recognitionRef.current?.start();
    } catch (error) {
      console.error("Start Error: - useSpeechRecognition.ts:82", error);
  }
}

  function stopListening() {
    recognitionRef.current?.stop();
  }

  return {
    isListening,
    startListening,
    stopListening,
  };
}