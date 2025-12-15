export type Headers = Record<string, string | string[] | undefined>;

export interface HttpRequest {
  method?: string;
  url?: string;
  headers: Headers;

  on(event: "data", cb: (chunk: any) => void): void;
  on(event: "end", cb: () => void): void;
  on(event: "error", cb: (err: any) => void): void;

  destroy(): void;
}

export interface HttpResponse {
  statusCode: number;
  setHeader(name: string, value: string): void;
  end(body?: string): void;
}