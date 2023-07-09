import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { GetTeamsResponse } from "./useTeams.type";

const getTeams = async () => {
  const response = await Api.get<GetTeamsResponse>("/organization/teams", {
    center: "buildcenter",
  });

  return response;
};

export const useTeams = () => {
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery({
    queryKey: [queryKeys.teams],
    queryFn: () => getTeams(),
    // useErrorBoundary: false,
  });

  return { response, isSuccess, isError };
};
