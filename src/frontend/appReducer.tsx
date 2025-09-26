import type { IFormattedClaudeResponse } from "src/types";

interface IAppData extends IFormattedClaudeResponse {
  testCasesTable?: string;
  error: {
    isError: boolean;
    message: string;
  };
  loading: {
    userStory: boolean;
    acceptanceCriteria: boolean;
    testCases: boolean;
  };
}

interface ILoadAction {
  type: "load";
  payload: IFormattedClaudeResponse;
}

interface ILoadUserStoryAction {
  type: "setUserStory";
  payload: Pick<IFormattedClaudeResponse, "title" | "userStory">;
}

interface ILoadAcceptanceCriteriaAction {
  type: "setAcceptanceCriteria";
  payload: Pick<IFormattedClaudeResponse, "acceptanceCriteria">;
}

interface ILoadTestCasesAction {
  type: "setTestCases";
  payload: Pick<IAppData, "testCasesTable">;
}

interface ISetLoading {
  type: "setLoading";
  payload: {
    key: keyof IAppData["loading"];
    value: boolean;
  };
}

interface ISetError {
  type: "setError";
  payload: string;
}

interface IClearError {
  type: "clearError";
}

type IAppActions =
  | ILoadAction
  | ISetError
  | IClearError
  | ILoadUserStoryAction
  | ILoadAcceptanceCriteriaAction
  | ILoadTestCasesAction
  | ISetLoading;

export const initialState: IAppData = {
  title: "",
  userStory: "",
  acceptanceCriteria: "",
  error: {
    isError: false,
    message: "",
  },
  loading: {
    userStory: false,
    acceptanceCriteria: false,
    testCases: false,
  },
};

export function appReducer(state: IAppData, action: IAppActions): IAppData {
  switch (action.type) {
    case "load":
      return initialState;
    case "setUserStory":
      return {
        ...state,
        ...action.payload,
      };
    case "setAcceptanceCriteria":
      return {
        ...state,
        ...action.payload,
      };
    case "setTestCases":
      return {
        ...state,
        ...action.payload,
      };
    case "setLoading":
      return {
        ...state,
        loading: {
          ...state.loading,
          [action.payload.key]: action.payload.value,
        },
      };
    case "setError":
      return {
        ...state,
        error: {
          isError: true,
          message: action.payload,
        },
      };
    case "clearError":
      return {
        ...state,
        error: {
          isError: false,
          message: "",
        },
      };
    default:
      return state;
  }
}
