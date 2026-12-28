import { apiRequest } from "./api";
import type { PlantAnalysis } from "../types/chat";

export async function analyzePlant(image: string): Promise<PlantAnalysis> {
  return apiRequest<PlantAnalysis>("/api/plants/analyze", {
    method: "POST",
    body: JSON.stringify({ image }),
  });
}
