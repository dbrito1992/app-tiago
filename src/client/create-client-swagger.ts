import { api } from "../../src/lib";

export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object
  ? T[P] extends Array<infer U>
  ? Array<DeepPartial<U>>
  : DeepPartial<T[P]>
  : T[P];
};


export function createClient<Swagger>({
  basePath,
  customBody,
  customHeaders,
}: {
  basePath?: string;
  customBody?: () => Record<string, string>;
  customHeaders?: () => Record<string, string>;
}) {
  function replaceUrlParams<Url extends string>(
    url: Url,
    params?: Record<string, any>,
    arrayFormat?: "repeat" | "brackets"
  ): string {
    if (!params) return url.slice(1);

    const usedParams = new Set<string>();

    const replacedUrl = url
      .replace(/\{(\w+)\}/g, (_, key) => {
        if (params[key] !== undefined) {
          usedParams.add(key);
          return encodeURIComponent(params[key]);
        }
        return `{${key}}`;
      })
      .slice(1);

    const unusedParams = Object.keys(params).reduce((acc, key) => {
      if (!usedParams.has(key)) {
        acc[key] = params[key];
      }
      return acc;
    }, {} as Record<string, any>);

    const query = serializeQueryParams(unusedParams, arrayFormat || "brackets");

    return query ? `${replacedUrl}?${query}` : replacedUrl;
  }

  async function client<
    Url extends keyof Swagger,
    Method extends keyof Swagger[Url]
  >({
    url,
    body,
    method,
    headers = {},
    arrayFormat,
  }: {
    url: Url;
    server?: boolean;
    method: Method;
    signal?: AbortSignal;
    headers?: Record<string, string>;
    arrayFormat?: "repeat" | "brackets";
    body?: DeepPartial<Omit<Swagger[Url][Method], "result">>;
  }) {
    const bodyOutSide = customBody?.() || {};
    const params = (body as any)?.params || {};

    let finalUrl: string;
    finalUrl = replaceUrlParams(
      url as string,
      { ...params, ...bodyOutSide },
      arrayFormat
    );

    const headersOutSide = customHeaders?.() || {};

    const response = await api(
      {
        url: finalUrl,
        method: method as any,
        body: { ...(body as any)?.requestBody, ...bodyOutSide },
        headers: { ...headersOutSide, ...headers },
      }
    );

    return response as Swagger[Url][Method] extends { result: infer R }
      ? R
      : never;
  }

  return { client }
}



function serializeQueryParams(
  params: Record<string, any>,
  arrayFormat: "repeat" | "brackets" = "brackets"
): string {
  const searchParams = new URLSearchParams();

  for (const key in params) {
    const value = params[key];

    if (value === null || value === undefined) continue;

    if (Array.isArray(value)) {
      for (const item of value) {
        if (arrayFormat === "brackets") {
          searchParams.append(`${key}[]`, String(item));
        } else {
          searchParams.append(key, String(item));
        }
      }
    } else {
      searchParams.append(key, String(value));
    }
  }

  return searchParams.toString();
}
