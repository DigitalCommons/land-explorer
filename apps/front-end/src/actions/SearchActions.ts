import type { AppThunk } from "@/store";
import { getRequest } from "./RequestActions";
import { fetchRelatedProperties } from "./LandOwnershipActions";
import { ProprietorResult } from "../types";
import { LEFT_PANE_TRAY } from "../reducers/LeftPaneReducer";
import type { SearchFilter } from "../reducers/SearchReducer";

const DEFAULT_PROPRIETOR_PAGE = 1;
const DEFAULT_PROPRIETOR_PAGE_SIZE = 10;
const MAX_SEARCH_TERM_LENGTH = 200;

/** Response of GET /api/proprietors, proxied from the property boundaries service. */
type ProprietorSearchResponse = {
  results: ProprietorResult[];
  totalResults: number;
  page: number;
  pageSize: number;
};

export const setSearchQuery = (query: string) => ({
  type: "SET_SEARCH_QUERY",
  payload: query,
});

export const setDropdownOpen = (isOpen: boolean) => ({
  type: "SET_DROPDOWN_OPEN",
  payload: isOpen,
});

export const setSearchFilter = (filter: SearchFilter | null = null) => ({
  type: "SET_SEARCH_FILTER",
  payload: filter,
});

export const toggleSearchFilter =
  (filter: SearchFilter): AppThunk =>
  (dispatch, getState) => {
    const { search } = getState();
    const newFilter = search?.activeFilter === filter ? null : filter;
    dispatch(setSearchFilter(newFilter));

    // Use resolvedQuery over query — prevents re-searching with a selected
    // proprietor name when the proprietor filter is toggled
    const query = (search?.resolvedQuery || search?.query || "").trim();

    if (query && newFilter !== "location") {
      dispatch(fetchProprietors(query));
    }
  };

export const clearSearchResults = () => ({
  type: "CLEAR_SEARCH_RESULTS",
});

export const resetSearchState = () => ({
  type: "RESET_SEARCH_STATE",
});

export const fetchProprietors = (
  query: string,
  page = DEFAULT_PROPRIETOR_PAGE,
  pageSize?: number,
): AppThunk<Promise<void>> => {
  return async (dispatch, getState) => {
    const trimmedQuery = query.trim();

    if (!trimmedQuery) {
      dispatch(clearSearchResults());
      dispatch(setSearchFilter(null));
      dispatch(setDropdownOpen(false));
      return;
    }

    const safeQuery = trimmedQuery.slice(0, MAX_SEARCH_TERM_LENGTH);
    const { search } = getState();
    const effectivePageSize =
      pageSize ??
      (search?.activeFilter === "proprietor"
        ? DEFAULT_PROPRIETOR_PAGE_SIZE
        : 5);

    dispatch({ type: "FETCH_PROPRIETORS_STARTED" });

    const response = await dispatch(
      getRequest<ProprietorSearchResponse>(
        `/api/proprietors?searchTerm=${encodeURIComponent(
          safeQuery,
        )}&page=${page}&pageSize=${effectivePageSize}`,
      ),
    );

    if (response === null) {
      dispatch({
        type: "FETCH_PROPRIETORS_FAILED",
        payload: "Error fetching proprietors",
      });
      return;
    }

    const results = Array.isArray(response.results) ? response.results : [];
    const total =
      typeof response.totalResults === "number"
        ? response.totalResults
        : results.length;

    dispatch({
      type: "FETCH_PROPRIETORS_SUCCEEDED",
      payload: { results, total },
      meta: {
        query: safeQuery,
        page: response.page || page,
        pageSize: response.pageSize || effectivePageSize,
      },
    });
  };
};

export const fetchProprietorPage =
  (page: number): AppThunk =>
  (dispatch, getState) => {
    const { search } = getState();

    if (search?.activeFilter !== "proprietor") return;

    const query = search?.resolvedQuery || search?.query || "";
    const pageSize =
      search?.resultCounts?.proprietors?.pageSize ||
      DEFAULT_PROPRIETOR_PAGE_SIZE;

    dispatch(fetchProprietors(query, page, pageSize));
  };

export const selectProprietorResult =
  (proprietor: ProprietorResult): AppThunk<Promise<void>> =>
  async (dispatch) => {
    const proprietorName = proprietor?.proprietorName || "";

    if (!proprietorName) return;

    dispatch({ type: "SET_ACTIVE", payload: LEFT_PANE_TRAY.OWNERSHIP_SEARCH });
    await dispatch(fetchRelatedProperties(proprietorName));
  };