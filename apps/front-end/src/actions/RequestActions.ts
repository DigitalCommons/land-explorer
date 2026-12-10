import axios from "axios";
import constants from "../constants";
import type { AppThunk } from "@/store";

/**
 * Make a GET request to the given API endpoint.
 *
 * If we hit a 401 Unauthorized error, timeout the session so the user returns to login screen.
 *
 * @param {string} endpoint the API endpoint, starting '/api/'
 * @param {AbortSignal} [signal] optional signal to cancel the request
 * @returns the response data, or null if the request failed or was cancelled
 */
export const getRequest = <T = unknown>(
  endpoint: string,
  signal?: AbortSignal,
): AppThunk<Promise<T | null>> => {
  return async (_dispatch, getState) => {
    try {
      const { sessionId } = getState().user;
      const response = await axios.get<T>(`${constants.ROOT_URL}${endpoint}`, {
        signal,
        headers: {
          "x-session-id": sessionId,
        },
      });
      return response.data;
    } catch (err) {
      if (axios.isCancel(err)) {
        return null;
      }

      console.error(`There was an error in ${endpoint} GET request`, err);      
    }
    return null;
  };
};

/**
 * Make a POST request to the given API endpoint.
 *
 * If we hit a 401 Unauthorized error, timeout the session so the user returns to login screen.
 *
 * @param {string} endpoint the API endpoint, starting '/api/'
 * @param body the data to include in the POST request
 * @returns whether the request was successful
 */
export const postRequest = (
  endpoint: string,
  body: unknown,
): AppThunk<Promise<boolean>> => {
  return async (dispatch) => {
    const data = await dispatch(postRequestWithResponse(endpoint, body));
    return data !== null;
  };
};

/**
 * Like postRequest, but resolves to the response body instead of a boolean.
 *
 * @returns the response data as T, or null if the request failed
 */
export const postRequestWithResponse = <T = unknown>(
  endpoint: string,
  body: unknown,
): AppThunk<Promise<T | null>> => {
  return async (_dispatch, getState) => {
    try {
      const { sessionId } = getState().user;
      const response = await axios.post<T>(
        `${constants.ROOT_URL}${endpoint}`,
        body,
        {
          headers: {            
            "x-session-id": sessionId,
          },
        },
      );
      // Empty response body is success - only a null return means failure
      return response.data ?? ("" as T);
    } catch (err) {
      console.error(`There was an error in ${endpoint} POST request`, err);      
    }
    return null;
  };
};
