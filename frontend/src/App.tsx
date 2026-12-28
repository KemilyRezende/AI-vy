import { useState } from "react";

import { Home } from "./pages/Home";
import { Chat } from "./pages/Chat";

import type { Page } from "./types/navigation";
import type { PlantAnalysis } from "./types/chat";

function App() {
  const [page, setPage] = useState<Page>("home");

  const [plant, setPlant] = useState<PlantAnalysis | null>(null);
  const [image, setImage] = useState<string | null>(null);

  switch (page) {
    case "home":
      return <Home setPage={setPage} setPlant={setPlant} setImage={setImage} />;

    case "chat":
      if (!plant || !image) {
        setPage("home");
        return null;
      }

      return <Chat plant={plant} image={image} />;
  }
}

export default App;
