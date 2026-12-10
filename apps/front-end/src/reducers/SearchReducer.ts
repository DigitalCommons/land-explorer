import { Action, ProprietorResult } from "../types";

export type SearchFilter = "proprietor" | "location";

type ProprietorResultCounts = {
  total: number;
  page: number;
  pageSize: number;
};

export type SearchState = {
  query: string;
  resolvedQuery: string;
  isDropdownOpen: boolean;
  activeFilter: SearchFilter | null;
  loadingProprietors: boolean;
  proprietorResults: ProprietorResult[];
  resultCounts: {
    proprietors: ProprietorResultCounts;
  };
};

type ProprietorsSucceededAction = Action<{
  results: ProprietorResult[];
  total: number;
}> & {
  type: "FETCH_PROPRIETORS_SUCCEEDED";
  meta: { query: string; page: number; pageSize: number };
};

type SearchAction =
  | (Action<string> & { type: "SET_SEARCH_QUERY" })
  | (Action<boolean> & { type: "SET_DROPDOWN_OPEN" })
  | (Action<SearchFilter | null> & { type: "SET_SEARCH_FILTER" })
  | (Action & { type: "FETCH_PROPRIETORS_STARTED" })
  | ProprietorsSucceededAction
  | (Action<string> & { type: "FETCH_PROPRIETORS_FAILED" })
  | (Action & { type: "CLEAR_SEARCH_RESULTS" })
  | (Action & { type: "RESET_SEARCH_STATE" })
  | Action;

const DEFAULT_PROPRIETOR_COUNTS: ProprietorResultCounts = {
  total: 0,
  page: 1,
  pageSize: 10,
};

const initialState: SearchState = {
  query: "",
  resolvedQuery: "",
  isDropdownOpen: false,
  activeFilter: null,
  loadingProprietors: false,
  proprietorResults: [],
  resultCounts: {
    proprietors: DEFAULT_PROPRIETOR_COUNTS,
  },
};

const SearchReducer = (
  state: SearchState = initialState,
  action: SearchAction,
): SearchState => {
  switch (action.type) {
    case "SET_SEARCH_QUERY":
      return {
        ...state,
        query: action.payload as string,
      };

    case "SET_DROPDOWN_OPEN":
      return {
        ...state,
        isDropdownOpen: action.payload as boolean,
      };

    case "SET_SEARCH_FILTER":
      return {
        ...state,
        activeFilter: action.payload as SearchFilter | null,
      };

    case "FETCH_PROPRIETORS_STARTED":
      return {
        ...state,
        loadingProprietors: true,
      };

    case "FETCH_PROPRIETORS_SUCCEEDED": {
      const { payload, meta } = action as ProprietorsSucceededAction;
      // Discard stale responses; allow pagination through via resolvedQuery check
      const isCurrentSearch = meta.query === state.query.trim();
      const isPaginationSearch = meta.query === state.resolvedQuery;

      if (!isCurrentSearch && !isPaginationSearch) {
        return state;
      }
      return {
        ...state,
        loadingProprietors: false,
        proprietorResults: payload?.results ?? [],
        resolvedQuery: meta.query || state.resolvedQuery,
        resultCounts: {
          ...state.resultCounts,
          proprietors: {
            total: payload?.total ?? 0,
            page: meta.page || 1,
            pageSize: meta.pageSize || 10,
          },
        },
      };
    }

    case "FETCH_PROPRIETORS_FAILED":
      return {
        ...state,
        loadingProprietors: false,
        proprietorResults: [],
        resultCounts: {
          ...state.resultCounts,
          proprietors: DEFAULT_PROPRIETOR_COUNTS,
        },
      };

    case "CLEAR_SEARCH_RESULTS":
      return {
        ...state,
        resolvedQuery: "",
        loadingProprietors: false,
        proprietorResults: [],
        resultCounts: {
          proprietors: DEFAULT_PROPRIETOR_COUNTS,
        },
      };

    case "RESET_SEARCH_STATE":
      return initialState;

    default:
      return state;
  }
};

export default SearchReducer;