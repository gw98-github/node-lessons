export interface Character {
  id: string;
  name: string;
  status: string;
  species: string;
  gender: string;
  episodesCount: number;
}

export type SortableField = "id" | "name" | "episodesCount";
