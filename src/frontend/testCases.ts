export function convertToJiraTable(testCases: string) {
  const maybeJSON = JSON.parse(testCases);
  const jiraFormat = maybeJSON.testCases.reduce((testCases, testCase) => {
    const { description, testId, expected } = testCase;
    return `${testCases ? testCases : ""}| ${testId} | ${description} | ${expected} |\n`;
  }, ``);

  return `| Test Case ID | Scenario | Expected Output |\n| --- | --- | --- |\n${jiraFormat}`;
}
