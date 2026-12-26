import { StatusPageInfo } from "../types";

export const name = "Apidly";

export const statusPageUrl = "https://apidly.com/status";

export const domains = ["apidly.com", "*.apidly.com"];

export const isServiceDefunct = false;

export const apidlyStatusInfo: StatusPageInfo = {
  name,
  domains,
  statusPageUrl,
  isServiceDefunct,
};
