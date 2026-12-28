
from typing import Literal
from pydantic import BaseModel, Field


CareCategory = Literal[
    "lighting",
    "watering",
    "temperature",
    "pet-safety"
]


class PlantCare(BaseModel):
    category: CareCategory
    title: str
    description: str


class PlantAnalysis(BaseModel):
    commonName: str = Field(description="Common name of the plant")
    scientificName: str = Field(description="Scientific name of the plant")
    description: str = Field(description="Short description of the plant")
    care: list[PlantCare] = Field(
        description="Care recommendations for the plant"
    )
