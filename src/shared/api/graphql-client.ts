const GRAPHQL_ENDPOINT = "https://graphql.anilist.co";

interface GraphQlResponse<T> {
  data?: T;
  errors?: Array<{ message: string }>;
}

export async function gqlFetch<T>(
  query: string,
  variables: Record<string, unknown>,
  signal?: AbortSignal,
) {
  const response = await fetch(GRAPHQL_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify({ query, variables }),
    signal,
  });

  const json: GraphQlResponse<T> = await response.json();

  if (!response.ok || json.errors?.length) {
    throw new Error(json?.errors?.[0]?.message ?? "Request failed!");
  }

  if (!json.data) {
    throw new Error("Response missing data");
  }

  return json.data;
}
