import ReactMarkdown from "react-markdown";

type AIvyMessageProps = {
  message: string;
};

export function AIvyMessage({ message }: AIvyMessageProps) {
  return (
    <div className="flex flex-col gap-5 py-5 font-sans md:py-3">
      <div className="text-lg text-forest leading-relaxed">
        <ReactMarkdown
          components={{
            h1: ({ children }) => (
              <h1 className="mb-3 text-2xl font-bold">{children}</h1>
            ),
            h2: ({ children }) => (
              <h2 className="mb-3 text-xl font-bold">{children}</h2>
            ),
            h3: ({ children }) => (
              <h3 className="mb-2 text-lg font-bold">{children}</h3>
            ),
            p: ({ children }) => (
              <p className="mb-3 last:mb-0 text-base">{children}</p>
            ),
            ul: ({ children }) => (
              <ul className="mb-3 list-disc space-y-2 pl-6 text-lg">
                {children}
              </ul>
            ),
            ol: ({ children }) => (
              <ol className="mb-3 list-decimal space-y-2 pl-6 text-base">
                {children}
              </ol>
            ),
            li: ({ children }) => <li className="text-base">{children}</li>,
            a: ({ children, href }) => (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sage !underline decoration-solid decoration-1 underline-offset-2 hover:text-forest transition-colors"
              >
                {children}
              </a>
            ),
            strong: ({ children }) => (
              <strong className="font-bold">{children}</strong>
            ),
            em: ({ children }) => <em className="italic">{children}</em>,
            hr: () => <hr className="my-4 border-sage" />,
          }}
        >
          {message}
        </ReactMarkdown>
      </div>
    </div>
  );
}
