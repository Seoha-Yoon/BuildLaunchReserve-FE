import { useState } from "react";
import { AdditionalInfoMain } from "../../components";
import { useUserInfo, useTeams, useUpdateMemberTeamAtSignIn } from "./hooks";
import { useModalStore } from "../../zustand";

export const AdditionalInfoMainPage = () => {
  const [selectedTeam, setSelectedTeam] = useState<string>("");
  const { response: userInfoResponse, isSuccess: userInfoIsSuccess } =
    useUserInfo(true);
  const { response: teamsResponse, isSuccess: teamsIsSuccess } = useTeams();
  const { refetch: updateTeamRefetch } = useUpdateMemberTeamAtSignIn({
    name: selectedTeam,
  });
  const { setHeaderTitle, setModalType } = useModalStore();

  const completeRegister = () => {
    if (selectedTeam === "") {
      setHeaderTitle("팀명을 선택해주세요.");
      setModalType("cancel");

      window.location.assign("#error");
    } else {
      updateTeamRefetch();
    }
  };

  if (
    teamsIsSuccess &&
    teamsResponse?.data !== undefined &&
    userInfoIsSuccess &&
    userInfoResponse?.data
  ) {
    return (
      <AdditionalInfoMain
        center={userInfoResponse.data.center}
        nickName={userInfoResponse.data.nickName}
        teams={teamsResponse.data}
        selectedTeam={selectedTeam}
        setSelectedTeam={setSelectedTeam}
        completeRegister={completeRegister}
      />
    );
  }

  return <div />; // TODO 스피너 등 로딩시 로직 처리 고려
};
