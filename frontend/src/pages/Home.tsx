import { Brand } from "../components/Brand";
import { UploadImage } from "../components/UploadImage";

import type { Page } from "../types/navigation";
import type { PlantAnalysis } from "../types/chat";
import { useState } from "react";
import { ErrorDialog } from "../components/ErrorDialog";

type HomeProps = {
  setPage: (page: Page) => void;
  setPlant: (plant: PlantAnalysis) => void;
  setImage: (image: string) => void;
};

export function Home({ setPage, setPlant, setImage }: HomeProps) {
  const [error, setError] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [errorAction, setErrorAction] = useState("");
  const [uploadKey, setUploadKey] = useState(0);

  function handleCloseError() {
    setError(false);
    setErrorMessage("");
    setErrorAction("");
    setUploadKey((previous) => previous + 1);
  }

  return (
    <main className="flex h-dvh flex-col overflow-hidden lg:flex-row">
      <Brand />

      <UploadImage
        key={uploadKey}
        setPage={setPage}
        setPlant={setPlant}
        setImage={setImage}
        setError={setError}
        setErrorMessage={setErrorMessage}
        setErrorAction={setErrorAction}
      />

      {error && (
        <ErrorDialog
          message={errorMessage}
          action={errorAction}
          onClose={handleCloseError}
        />
      )}
    </main>
  );
}
