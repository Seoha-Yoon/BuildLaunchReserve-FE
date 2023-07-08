import { useQuery } from "@tanstack/react-query";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import { MINUTE } from "../../../react-query/constants";
import { useAuthStore } from "../../../zustand";
import { GetTeamsResponse } from "./useTeams.type";

const getTeams = async (atk: string | null) => {
  const response = await Api.get<GetTeamsResponse>(
    "/organization/teams",
    {
      center: "buildcenter",
    },
    { Authorization: `Bearer ${atk || ""}` }
  );

  return response;
};

export const useTeams = () => {
  const atk = useAuthStore((state) => state.atk);
  const {
    data: response,
    isSuccess,
    isError,
  } = useQuery({
    queryKey: [queryKeys.teams],
    queryFn: () => getTeams(atk),
    staleTime: 1 * MINUTE,
    cacheTime: 5 * MINUTE,
    useErrorBoundary: false,
  });

  return { response, isSuccess, isError };
};
