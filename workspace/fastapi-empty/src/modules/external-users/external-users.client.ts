const DEFAULT_TIMEOUT = 3000;
const MAX_RETRIES = 3;
const RETRY_DELAY = 500;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

class ExternalUsersClient {
  private url = "https://jsonplaceholder.typicode.com/users";

  async fetchWithRetry() {
    let lastError: unknown;
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        const response = await fetch(this.url, {
          signal: AbortSignal.timeout(DEFAULT_TIMEOUT),
        });

        if (!response.ok) {
          throw new Error(`External API error: ${response.status}`);
        }

        return response;
      } catch (error) {
        lastError = error;

        if (attempt < MAX_RETRIES) {
          await sleep(RETRY_DELAY);
        }
      }
    }
  }

  async getUsers() {
    const response = await this.fetchWithRetry();
    return response!.json();
  }
}

export const externalUsersClient = new ExternalUsersClient();
