import { CareItem } from "./CareItem";
import type { PlantAnalysis } from "../../types/chat";

type InitialMessageProps = {
  image: string;
  plantAnalysis: PlantAnalysis;
};

export function InitialMessage({ image, plantAnalysis }: InitialMessageProps) {
  return (
    <div className="flex flex-col gap-5 font-sans py-5 md:py-3">
      <div>
        <img
          src={image}
          alt={plantAnalysis.commonName}
          className="rounded-2xl w-60 h-auto"
        />
      </div>

      <div className="flex flex-col gap-3">
        <div>
          <h1 className="text-2xl font-bold text-forest">
            {plantAnalysis.commonName}
          </h1>

          <p className="text-md italic text-sage">
            {plantAnalysis.scientificName}
          </p>
        </div>

        <p className="text-lg text-forest">{plantAnalysis.description}</p>

        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold text-forest">Recommended Care</h2>

          <div className="flex flex-col gap-4">
            {plantAnalysis.care.map((item) => (
              <CareItem
                key={item.category}
                category={item.category}
                description={item.description}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
