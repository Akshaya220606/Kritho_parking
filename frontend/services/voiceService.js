import { api } from "./api";

export const voiceService = {
  ask: async (query) => {
    const result = await api.voiceQuery(query);
    return result.response;
  }
};
