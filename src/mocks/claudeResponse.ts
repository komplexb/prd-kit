export const mockUserStory = {
  title: "Predictive Analytics Engine for Sales Forecasting",
  userStory:
    "Feature: Predictive Analytics Engine for Sales Forecasting\n" +
    "\n" +
    "Scenario: Forecast Sales Using Historical Data\n" +
    "  Given a predictive analytics engine that can process historical sales data\n" +
    "  When I input seasonal trends, market conditions, and other relevant variables\n" +
    "  Then the engine should forecast future sales figures accurately\n" +
    "\n" +
    "Scenario: Continuous Learning and Refinement\n" +
    "  Given a predictive analytics engine that can process new data\n" +
    "  When new sales data becomes available\n" +
    "  Then the engine should learn from the new data and refine its predictions accordingly",
};
export const mockAcceptanceCriteria = {
  acceptanceCriteria:
    "1. The predictive analytics engine should be able to process historical sales data in various formats (e.g., CSV, Excel, databases).\n" +
    "2. The engine should allow users to input seasonal trends, market conditions, and other relevant variables that may impact sales.\n" +
    "3. The forecasted sales figures should have a reasonable accuracy level, with a configurable threshold for acceptable error margins.\n" +
    "4. The engine should be able to continuously learn and refine its predictions as new sales data becomes available.\n" +
    "5. The engine should provide visualizations and reports to help users understand and analyze the forecasted sales figures.\n" +
    "6. The engine should have robust error handling and validation mechanisms to ensure data integrity and reliability.\n" +
    "7. The engine should be scalable and able to handle large volumes of data efficiently.\n" +
    "8. The engine should have appropriate security measures in place to protect sensitive data.\n" +
    "9. The engine should be well-documented and provide user-friendly interfaces for configuration and operation.\n" +
    "10. The engine should be compatible with existing systems and integrate seamlessly with other business intelligence tools.",
};

export const mockTestCases = {
  testCases: [
    {
      testId: "1",
      description:
        "The predictive analytics engine should be able to process historical sales data in various formats (e.g., CSV, Excel, databases).",
      expected:
        "The engine processes CSV files containing historical sales data.",
    },
  ],
};

export const mockUserStoryAC = {
  ...mockUserStory,
  ...mockAcceptanceCriteria,
};
