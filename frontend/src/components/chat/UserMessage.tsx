type userMessageProps = {
  message: string;
};

export function UserMessage({ message }: userMessageProps) {
  return (
    <div className="flex justify-end">
      <div className="max-w-[80%] rounded-2xl rounded-br-sm bg-forest px-4 py-3">
        <p className="text-lg text-cream">{message}</p>
      </div>
    </div>
  );
}
