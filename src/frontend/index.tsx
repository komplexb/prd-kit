import ForgeReconciler, {
  Button,
  Form,
  TextArea,
  Label,
  useProductContext,
  FormFooter,
  FormSection,
  ButtonGroup,
  Box,
  Inline,
  ProgressBar,
} from "@forge/react";
import React, { useEffect, useState, Fragment, useReducer } from "react";
import type {
  TCreateTestCasesReturn,
  IFormattedClaudeResponse,
} from "../types";
import { mockTestCases } from "../mocks/claudeResponse";
import { isTestCaseCorrectFormat } from "./isTestCaseCorrectFormat";
import { invoke } from "@forge/bridge";
import { Error, FeedbackModal, HelpModal } from "../components";
import { MessageParam } from "@anthropic-ai/sdk/resources/messages";
import { convertToJiraTable } from "./testCases";
import { appReducer, initialState } from "./appReducer";
import { answerInJson } from "../modules/constants";

async function createUserStory({
  contentId,
  selectedText,
}: {
  contentId: string;
  selectedText: string;
}) {
  try {
    const claudeResponse = await invoke<
      Pick<IFormattedClaudeResponse, "title" | "userStory">
    >("generateUserStory", {
      contentId,
      selectedText,
    });

    return claudeResponse;
  } catch (error) {
    console.log(error);
    throw { message: "Error creating user story" };
  }
}

async function createAcceptanceCriteria(userStory: string) {
  try {
    const acceptanceCriteria = await invoke<string>(
      "generateAcceptanceCriteria",
      {
        userStory,
      },
    );

    return acceptanceCriteria;
  } catch (error) {
    console.log(error);
    throw { message: "Error creating acceptance criteria" };
  }
}

async function createTestCases({
  askForTestCases,
}: {
  askForTestCases: MessageParam[];
}) {
  try {
    const testCases = await invoke<TCreateTestCasesReturn>("getTestCases", {
      askForTestCases,
    });

    return testCases;
  } catch (error) {
    console.log(error);
    throw { message: "Something went wrong please try again" };
  }
}

const App = () => {
  const [isFeedbackModalOpen, setFeedbackModalOpen] = useState(false);
  const [isHelpModalOpen, setHelpModalOpen] = useState(false);
  const context = useProductContext();
  const [state, dispatch] = useReducer(appReducer, initialState);
  const isError = state.error.isError;
  const errorMessage = state.error.message;

  function handleTestCasesError() {
    dispatch({
      type: "setError",
      payload: "Test Cases - Sorry, something went wrong. Please try again.",
    });
  }

  const handleAddTestCases = async ({ acceptanceCriteria }) => {
    if (state.error.isError) {
      handleTestCasesError();
    } else {
      try {
        dispatch({
          type: "setLoading",
          payload: { key: "testCases", value: true },
        });
        const prompt = `
            <example>${JSON.stringify(mockTestCases)}</example>
            <prompt>
              Based on ${acceptanceCriteria} provide:
              - Test cases that verify each acceptance criterion, with variable substitution for similar test cases
              - Each test case must have testId (string), description (string), and expected (string)
              - Respond with syntactically correct JSON { testCases } as seen in <example>
              - Check the response for errors and correct them if necessary
            </prompt>
        `;
        const askForTestCases: MessageParam[] = [
          {
            role: "user",
            content: [{ text: prompt, type: "text" }, answerInJson],
          },
        ];

        const getTestCases = await createTestCases({ askForTestCases });

        if ("error" in getTestCases) {
          console.log(
            `Error generating test cases: ${JSON.stringify(getTestCases)}`,
          );
        } else {
          const maybeJSON = JSON.parse(getTestCases.content[0].text);

          if (isTestCaseCorrectFormat(maybeJSON)) {
            const jiraFormat = convertToJiraTable(getTestCases.content[0].text);

            dispatch({
              type: "setTestCases",
              payload: { testCasesTable: jiraFormat },
            });
          } else {
            throw { message: "Error in test cases format" };
          }
        }
      } catch (error) {
        console.log(error);
        handleTestCasesError();
      } finally {
        dispatch({
          type: "setLoading",
          payload: { key: "testCases", value: false },
        });
      }
    }
  };

  const selectedText: string = context?.extension?.selectedText;

  useEffect(() => {
    const fetchData = async () => {
      try {
        dispatch({ type: "clearError" });

        if (selectedText && context?.extension?.content?.id) {
          // Generate user story
          dispatch({
            type: "setLoading",
            payload: { key: "userStory", value: true },
          });
          const userStory = await createUserStory({
            contentId: context?.extension?.content?.id,
            selectedText,
          });

          if ("error" in userStory) {
            throw {
              message: `Error in userStory: ${JSON.stringify(userStory)}`,
            };
          } else {
            dispatch({ type: "setUserStory", payload: userStory });

            // Generate acceptance criteria
            dispatch({
              type: "setLoading",
              payload: { key: "acceptanceCriteria", value: true },
            });
            const acceptanceCriteria = await createAcceptanceCriteria(
              userStory.userStory,
            );

            if (typeof acceptanceCriteria === "string") {
              dispatch({
                type: "setAcceptanceCriteria",
                payload: { acceptanceCriteria },
              });

              // Generate test cases
              await handleAddTestCases({ acceptanceCriteria });
            }
          }
        }
      } catch (error) {
        console.log(error);
        dispatch({
          type: "setError",
          payload:
            "User Story - Sorry, something went wrong. Please try again.",
        });
      } finally {
        dispatch({
          type: "setLoading",
          payload: { key: "userStory", value: false },
        });
        dispatch({
          type: "setLoading",
          payload: { key: "acceptanceCriteria", value: false },
        });
      }
    };

    fetchData();
  }, [selectedText, context?.extension?.content?.id]);

  const isLoadingAny = Object.values(state.loading).some(Boolean);

  const testCaseMessage = state.testCasesTable
    ? `Test Cases\n\n${state.testCasesTable}`
    : "";
  const textAreaValue =
    !state.userStory || !state.acceptanceCriteria || !testCaseMessage
      ? ""
      : `${state.userStory}\n\nAcceptance Criteria\n\n${state.acceptanceCriteria}\n\n${testCaseMessage}`;
  return (
    <Fragment>
      {isError && <Error errorMessage={errorMessage} />}
      <Form onSubmit={() => {}}>
        <FormSection>
          {isLoadingAny && (
            <Box xcss={{ marginBottom: "space.200" }}>
              <ProgressBar isIndeterminate />
            </Box>
          )}
          <Label labelFor="message">PRD Kit User story</Label>
          <TextArea
            name="userStory"
            id="message"
            value={textAreaValue}
            placeholder="Your user story"
            isReadOnly={true}
            resize="vertical"
            minimumRows={15}
          />
        </FormSection>
        <FormFooter>
          <Box xcss={{ minWidth: "368px" }}>
            <Inline alignInline="center">
              <ButtonGroup>
                <Button
                  onClick={() => setHelpModalOpen(true)}
                  iconBefore="question-circle"
                >
                  Help
                </Button>
                <Button
                  onClick={() => setFeedbackModalOpen(true)}
                  iconBefore="feedback"
                >
                  Feedback
                </Button>
              </ButtonGroup>
            </Inline>
          </Box>
        </FormFooter>
        {isFeedbackModalOpen && (
          <FeedbackModal
            handleClose={setFeedbackModalOpen}
            isOpen={isFeedbackModalOpen}
          />
        )}
        {isHelpModalOpen && (
          <HelpModal handleClose={setHelpModalOpen} isOpen={isHelpModalOpen} />
        )}
      </Form>
    </Fragment>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
