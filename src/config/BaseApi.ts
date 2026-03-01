import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";

import { BASE_URL } from "./httpConfig";
import { CONSTANTS } from "../common/constants";
import {
  getBrowserName,
  getBrowserVersion,
  getDeviceType,
} from "../utils/utils";

const navigator = window.navigator;

const baseQueryWithHeaders = fetchBaseQuery({
  baseUrl: BASE_URL,
  prepareHeaders: (headers: any) => {
    const token = localStorage.getItem(CONSTANTS.TOKEN);
    const deviceDetails = localStorage.getItem(CONSTANTS.DEVICE_DETAILS);

    if (token) {
      headers.set("Authorization", `Bearer ${token}`);
    }
    headers.set("x-auth-platform", "mobile");
    headers.set("x-device-details", deviceDetails || "");
    headers.set("x-browser-name", getBrowserName(navigator.userAgent));
    headers.set("x-browser-version", getBrowserVersion(navigator.userAgent));
    headers.set("x-device-type", getDeviceType(navigator.userAgent));
    headers.set("x-device-platform", navigator?.platform);
    return headers;
  },
});

const baseQueryWithReauth: BaseQueryFn<
  any,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  const result = await baseQueryWithHeaders(args, api, extraOptions);

  if (result?.error?.status === 511) {
    localStorage.clear();
    window.location.href = "/login";
  }

  return result;
};

export const BaseApi = createApi({
  reducerPath: "baseApi",
  baseQuery: baseQueryWithReauth,
  keepUnusedDataFor: 300,
  endpoints: () => ({}),
});
