type ErrorDialogProps = {
  action: string;
  message: string;
  onClose: () => void;
};

export function ErrorDialog({ message, action, onClose }: ErrorDialogProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-6 gap-5">
      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="error-title"
        className="w-full max-w-sm rounded-2xl bg-cream p-6 shadow-xl"
      >
        <h2 id="error-title" className="text-lg font-bold text-center">
          Oops! Something went wrong.
        </h2>

        <div className="mt-5 flex flex-col items-center gap-2">
          <p className="text-lg text-muted text-center">{message}</p>
          <p className="text-lg text-muted text-center">{action}</p>
        </div>

        <div className="mt-5 flex justify-center">
          <button
            onClick={onClose}
            className="rounded-full bg-forest px-6 py-2 font-semibold text-white transition-colors hover:bg-sage"
          >
            Try again
          </button>
        </div>
      </div>
    </div>
  );
}
