import { type FormEvent } from "react";

type ChatInputProps = {
  onSend: (message: string) => void;
  message: string;
  setMessage: (message: string) => void;
};

export function ChatInput({ onSend, message, setMessage }: ChatInputProps) {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const trimmedMessage = message.trim();

    if (!trimmedMessage) return;

    onSend(trimmedMessage);
    setMessage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="
        w-full rounded-full
        border border-sage
        bg-cream px-5 py-3
        transition-colors
        focus-within:border-forest
      "
    >
      <input
        type="text"
        value={message}
        onChange={(event) => setMessage(event.target.value)}
        placeholder="Ask AI·vy..."
        className="
          w-full bg-transparent
          font-sans text-sm text-heading
          placeholder:text-muted
          outline-none
        "
      />
    </form>
  );
}
