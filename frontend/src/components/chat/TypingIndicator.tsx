export function TypingIndicator() {
  return (
    <div className="flex w-fit items-center gap-1 rounded-2xl px-4 py-3">
      {[0, 1, 2].map((dot) => (
        <span
          key={dot}
          className="h-2 w-2 animate-bounce rounded-full bg-sage"
          style={{ animationDelay: `${dot * 150}ms` }}
        />
      ))}
    </div>
  );
}
