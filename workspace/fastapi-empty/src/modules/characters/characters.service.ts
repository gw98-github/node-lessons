import { charactersClient } from "./characters.client";
import type { Character, SortableField } from "./characters.model";

class CharactersService {
  async getCharacters(limit: number, by: SortableField, desc?: boolean) {
    const characters = await charactersClient.getCharacters(limit);
    return this.sortCharacters(characters, by, desc);
  }

  sortCharacters(characters: Array<Character>, by: SortableField, desc = true) {
    const sortableFields: SortableField[] = ["id", "name", "episodesCount"];

    if (!sortableFields.includes(by)) throw new Error();

    const result = [...characters].sort((a, b) => {
      let valA = a[by];
      let valB = b[by];

      let comparison = 0;
      if (typeof valA === "number" && typeof valB === "number") {
        comparison = valA - valB;
      } else {
        comparison = String(valA).localeCompare(String(valB));
      }

      if (comparison === 0) {
        return String(a.name).localeCompare(String(b.name));
      }

      return desc ? -comparison : comparison;
    });

    return result;
  }
}

export const charactersService = new CharactersService();
