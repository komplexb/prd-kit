import api, { route, storage } from "@forge/api";

/**
 * https://developer.atlassian.com/cloud/jira/platform/connect-cookbook/#create-a-jira-issue
Assume compatibility for Jira versions 8.4 and later
Step 1: Get the project ID
Creating an issue using the Jira REST API is as simple as making a POST with a JSON document.To create an issue, you will need to know certain key metadata, like the ID of the project that the issue will be created in, the ID of the issue type, and which fields to fill.First, you need to decide which project to use.You can get a list of all the projects from the following endpoint:
http://localhost:8080/rest/api/2/project

Step 2: Get the issue type
After finding the project you want, you will need its ID or key.You will use this information to retrieve the issue types in this project:
http://localhost:8080/rest/api/2/issue/createmeta/{projectIdOrKey}/issuetypes

Step 3: Creating an issue using a project key and field names
Create an issue with https://developer.atlassian.com/platform/forge/apis-reference/fetch-api-product.requestjira/
Path: http://localhost:8080/rest/api/2/issue/

* Steps
* - generate an issue title with AI
* - see if confluence endpoint provides key of connected project
* - use that key to with the JIRA endpoint to create an issue
* @param title
* @param content
*/
export const raiseJiraIssue = async (
  projectKey = "PKTI", // todo 1 - this should be dynamic
  summary = "[Issue Summary]",
  description: string,
) => {
  let baseUrl = await storage.get("baseUrl");

  if (!baseUrl || baseUrl === "") {
    baseUrl = await setBaseUrl();
  }

  try {
    const response = await api.asApp().requestJira(route`/rest/api/2/issue/`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fields: {
          project: {
            key: projectKey,
          },
          summary,
          description,
          issuetype: {
            name: "Task", // todo 3 - this should be dynamic
          },
        },
      }),
    });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Failed to create issue: ${text}`);
    }

    const data = await response.json();
    const issueKey = data.key;

    // Construct the URL to the issue
    return {
      url: `${baseUrl}/browse/${issueKey}`,
      issueKey,
    };
  } catch (error) {
    // todo: gracefully manage errors
    console.error(`Failed to raiseJiraIssue: ${error}`);
    throw error;
  }
};

async function setBaseUrl() {
  try {
    const response = await api
      .asUser()
      .requestConfluence(route`/wiki/rest/api/settings/systemInfo`, {
        headers: {
          Accept: "application/json",
        },
      });

    if (!response.ok) {
      const text = await response.text();
      throw new Error(`Failed to get site information: ${text}`);
    }

    const data = await response.json();
    // https://[space-name].atlassian.net/wiki => https://[space-name].atlassian.net
    const cleanBaseUrl = data?.baseUrl.replace("/wiki", "");

    await storage.set("baseUrl", cleanBaseUrl);
    return cleanBaseUrl;
  } catch (error) {
    // todo: gracefully manage errors
    console.error(`Failed to setBaseUrl: ${error}`);
    throw error;
  }
}
