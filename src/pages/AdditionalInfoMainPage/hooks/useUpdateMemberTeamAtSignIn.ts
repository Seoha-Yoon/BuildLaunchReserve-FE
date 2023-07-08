import { useQuery } from "@tanstack/react-query";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Api from "../../../services/ApiService";
import { UpdateMemberTeamAtSignInReqType } from "./useUpdateMemberTeamAtSignIn.type";
import { queryKeys } from "../../../react-query/queryKeys";
import { useAuthStore, useModalStore } from "../../../zustand";

const updateMemberTeamAtSignIn = async ({
  name,
  atk,
}: UpdateMemberTeamAtSignInReqType) => {
  const response = await Api.put<null>(
    "/auth/enroll/team",
    {
      name,
    },
    atk
  );

  return response;
};

export const useUpdateMemberTeamAtSignIn = ({
  name,
}: Omit<UpdateMemberTeamAtSignInReqType, "atk">) => {
  const atk = useAuthStore((state) => state.atk);
  const { setHeaderTitle, setModalType } = useModalStore();
  const navigate = useNavigate();
  const {
    data: response,
    isError,
    isSuccess,
    error,
    refetch,
  } = useQuery(
    [queryKeys.updateMemberTeam, name],
    () => updateMemberTeamAtSignIn({ name, atk }),
    { cacheTime: 0, staleTime: 0, enabled: false }
  );

  useEffect(() => {
    if (isSuccess) {
      navigate("/");
    }
    if (isError) {
      setHeaderTitle(
        "팀 정보를 등록하던 중에 오류가 발생했습니다. 다시 시도해주세요"
      );
      setModalType("cancel");
      window.location.assign("#error");
    }
  }, [isSuccess, isError]);

  return { response, isError, isSuccess, error, refetch };
};
