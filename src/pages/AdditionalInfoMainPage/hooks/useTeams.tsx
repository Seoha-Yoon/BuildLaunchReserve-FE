import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { GetTeamsResponse } from "./useTeams.type";
import { useAuthStore } from "../../../zustand";

const getTeams = async () => {
  const response = await Api.get<GetTeamsResponse>("/organization/teams", {
    center: "buildcenter",
  });

  return response;
};

export const useTeams = () => {
  const { isLoggedIn, atk } = useAuthStore();
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery({
    queryKey: [queryKeys.teams],
    queryFn: () => getTeams(),
    enabled: isLoggedIn && atk !== null && atk.length > 0,
  });

  return { response, isSuccess, isError };
};
