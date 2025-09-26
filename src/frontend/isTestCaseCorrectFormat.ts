export interface ITestCase {
  testId: string;
  description: string;
  expected: string;
}

// TODO replace any with "unknown" and resolve type validation - Tom
export function isTestCaseCorrectFormat(
  maybejson: any,
): maybejson is Record<"testCases", ITestCase[]> {
  if (
    typeof maybejson === "object" &&
    "testCases" in maybejson &&
    Array.isArray(maybejson.testCases)
  ) {
    return maybejson.testCases.every((testCase: ITestCase) => {
      return (
        typeof testCase.testId === "string" &&
        typeof testCase.description === "string" &&
        typeof testCase.expected === "string"
      );
    });
  }

  return false;
}
