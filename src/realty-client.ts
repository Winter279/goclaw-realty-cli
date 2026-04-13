/**
 * HTTP client for RealtyAPI (Zillow endpoints).
 * Base URL: https://zillow.realtyapi.io
 * Auth: x-realtyapi-key header
 * All endpoints are GET with query params.
 */

const RETRY_DELAY_MS = 2000;

export class RealtyApiError extends Error {
  constructor(
    public readonly status: number,
    public readonly body: string,
  ) {
    super(`RealtyAPI error ${status}: ${body}`);
    this.name = "RealtyApiError";
  }
}

export class RealtyClient {
  private readonly headers: Record<string, string>;

  constructor(
    apiKey: string,
    private readonly baseUrl = "https://zillow.realtyapi.io",
  ) {
    this.headers = {
      "x-realtyapi-key": apiKey,
      Accept: "application/json",
    };
  }

  /** Generic GET request to any endpoint with query params. */
  async get<T = unknown>(
    path: string,
    params: Record<string, string | number | boolean | undefined> = {},
  ): Promise<T> {
    const url = new URL(path, this.baseUrl);
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== "") {
        url.searchParams.set(key, String(value));
      }
    }
    return this.request(url.toString()) as Promise<T>;
  }

  /** GET with one 429 retry after RETRY_DELAY_MS. */
  private async request(url: string): Promise<unknown> {
    const response = await fetch(url, {
      method: "GET",
      headers: this.headers,
    });

    if (response.status === 429) {
      await sleep(RETRY_DELAY_MS);
      const retried = await fetch(url, {
        method: "GET",
        headers: this.headers,
      });
      return this.parseResponse(retried);
    }

    return this.parseResponse(response);
  }

  private async parseResponse(response: Response): Promise<unknown> {
    const text = await response.text();
    if (!response.ok) {
      throw new RealtyApiError(response.status, text);
    }
    try {
      return JSON.parse(text) as unknown;
    } catch {
      return text;
    }
  }
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
