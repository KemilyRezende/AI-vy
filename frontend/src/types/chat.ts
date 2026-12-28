export type CareCategory =
  | "lighting"
  | "watering"
  | "temperature"
  | "pet-safety";

export type PlantCare = {
  category: CareCategory;
  title: string;
  description: string;
};

export type PlantAnalysis = {
  commonName: string;
  scientificName: string;
  description: string;
  care: PlantCare[];
};

export type ChatMessage =
  | {
      type: "initial";
      id: string;
      plant: PlantAnalysis;
      image: string;
    }
  | {
      type: "user" | "assistant";
      id: string;
      content: string;
    };
