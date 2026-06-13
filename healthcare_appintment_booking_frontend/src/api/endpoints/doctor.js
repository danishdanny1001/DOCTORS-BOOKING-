import { getQueryParams } from "../../utils/functions/queryParams";
import { privateRequest } from "../requestMethods";

export const getAllDoctors = async (params) => {
  const query = getQueryParams(params);
  const url = query ? `/doctor?${query}` : "/doctor";
  return privateRequest.get(url);
};
export const createDoctors = async (payload) => {
  return privateRequest.post("/doctor", payload);
};
