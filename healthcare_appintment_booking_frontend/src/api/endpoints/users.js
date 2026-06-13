import { privateRequest } from "../requestMethods";

export const getAllPatient = async () => {
  return privateRequest.get("/patient");
};

export const createPatient = async (payload) => {
  return privateRequest.post("/auth/user", payload);
};
export const verifyPatient = async (payload) => {
  return privateRequest.post("/auth/user-verify", payload);
};
