import type { ChatMessage, PlantAnalysis } from "./chat";
import Monstera from "../image/montesera.webp";

export const image = Monstera;

export const plantMock: PlantAnalysis = {
  commonName: "Monstera",
  scientificName: "Monstera deliciosa",
  description:
    "A tropical climbing plant known for its large, distinctive split leaves.",
  care: [
    {
      category: "lighting",
      title: "Lighting",
      description: "Bright, indirect light.",
    },
    {
      category: "watering",
      title: "Watering",
      description: "Water when the top layer of soil feels dry.",
    },
    {
      category: "temperature",
      title: "Temperature",
      description:
        "Prefers warm environments and should be protected from extreme cold.",
    },
    {
      category: "pet-safety",
      title: "Pet Safety",
      description:
        "Contains calcium oxalate crystals and can be toxic if ingested.",
    },
  ],
};

export const chatMock: ChatMessage[] = [
  {
    id: "initial",
    type: "initial",
    plant: plantMock,
    image,
  },
  {
    id: "user-1",
    type: "user",
    content: "How often should I water my Monstera?",
  },
  {
    id: "assistant-1",
    type: "assistant",
    content:
      "You should water your Monstera when the top layer of the soil is dry. Instead of following a strict schedule, check the substrate before watering to make sure your plant gets just the right amount of moisture.",
  },
];
