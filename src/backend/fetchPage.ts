import api, { route } from "@forge/api";
import { storage } from "@forge/api";

const CACHE_TTL = 1000 * 60 * 30; // 30 minutes

interface CachedPage {
  content: string;
  timestamp: number;
}

/**
 * @remarks: This function takes in the Content ID of the page the Macro is sitting on and requests the page thru the API.
 * https://developer.atlassian.com/cloud/confluence/rest/v2/api-group-page/#api-pages-id-get
 * @param contentId
 * @returns
 */
export const fetchConfluencePage = async (contentId: string) => {
  // Check cache first
  const cacheKey = `page_${contentId}`;
  const cachedData = (await storage.get(cacheKey)) as CachedPage;

  if (cachedData) {
    const now = Date.now();
    if (now - cachedData.timestamp < CACHE_TTL) {
      return cachedData.content;
    }
  }

  // If cache miss or stale, fetch from API
  const response = await api
    .asUser()
    .requestConfluence(
      route`/wiki/api/v2/pages/${contentId}?body-format=storage`,
      {
        headers: {
          Accept: "application/json",
        },
      },
    );

  // Extract the content of the page
  const responseData = await response.json();
  const pageContent = responseData?.body?.storage?.value;

  // Cache the result
  await storage.set(cacheKey, {
    content: pageContent,
    timestamp: Date.now(),
  });

  return pageContent;
};
