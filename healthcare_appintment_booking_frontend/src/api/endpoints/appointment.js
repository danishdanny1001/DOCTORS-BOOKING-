import { getQueryParams } from "../../utils/functions/queryParams";
import { privateRequest } from "../requestMethods";

export const getAllAppointments = async (params) => {
  const query = getQueryParams(params);
  const url = query ? `/appointment?${query}` : "/appointment";
  return privateRequest.get(url);
};

export const createAppointment = async (payload) => {
  return privateRequest.post("/appointment", payload);
};

export const updateStatus = async (id, payload) => {
  return privateRequest.put(`/appointment/${id}/confirm`, payload);
};
