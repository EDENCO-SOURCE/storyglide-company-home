import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { getSiteContent } from "./content.functions";
import { defaultContent, type SiteContent } from "./content-defaults";

export const contentQueryOptions = queryOptions({
  queryKey: ["site-content"],
  queryFn: async () => JSON.parse(await getSiteContent()) as Record<string, unknown>,
  staleTime: 60_000,
});

export function mergeContent(overrides: Record<string, unknown>): SiteContent {
  const merged: Record<string, unknown> = { ...defaultContent };
  for (const [k, v] of Object.entries(defaultContent)) {
    const o = overrides[k];
    if (o && typeof o === "object") merged[k] = { ...v, ...(o as object) };
  }
  return merged as SiteContent;
}

export function useContent(): SiteContent {
  const { data } = useSuspenseQuery(contentQueryOptions);
  return mergeContent(data);
}
