import { ExternalApiError } from "../../errors/errors";
import { Character } from "./characters.model";

const TIMEOUT = 3000;

class CharactersClient {
  private apiPath = "https://rickandmortyapi.com/api";

  async getCharacters(limit: number) {
    const results = [];
    let apiUrl: string | null = `${this.apiPath}/character`;

    while (apiUrl && results.length < limit) {
      let response;

      try {
        response = await fetch(apiUrl, {
          signal: AbortSignal.timeout(TIMEOUT),
        });
      } catch (e) {
        if (e instanceof Error && e.name === "TimeoutError") {
          throw new ExternalApiError("External API Timeout");
        }

        throw new ExternalApiError("External API Connection Failed");
      }

      if (!response.ok) {
        throw new ExternalApiError(`External API Error: ${response.status}`);
      }

      const data = await response.json();

      if (Array.isArray(data.results)) {
        results.push(...data.results);
      }

      apiUrl = data.info?.next ?? null;
    }

    return this.mapCharacters(results.slice(0, limit));
  }

  private mapCharacters(response: any): Array<Character> {
    return response.map((c: any) => {
      const episodesCount = Array.isArray(c.episode) ? c.episode.length : 0;
      return {
        id: c.id,
        name: c.name,
        status: c.status,
        species: c.species,
        gender: c.gender,
        episodesCount,
      };
    });
  }
}

export const charactersClient = new CharactersClient();
