import { useState } from "react";
import { AdditionalInfoMain } from "../../components";
import { useMyPageInfo, useTeams, useUpdateMemberTeamAtSignIn } from "./hooks";

export const AdditionalInfoMainPage = () => {
  const [selectedTeam, setSelectedTeam] = useState<string>("");
  const { response: myPageInfoResponse, isSuccess: myPageInfoIsSuccess } =
    useMyPageInfo(true);
  const { response: teamsResponse, isSuccess: teamsIsSuccess } = useTeams();
  const { refetch: updateTeamRefetch } = useUpdateMemberTeamAtSignIn(
    {
      name: selectedTeam,
    }
  );

  const completeRegister = () => {
    if (selectedTeam === "") {
      alert("팀을 선택해주세요.");
    } else {
      updateTeamRefetch();
    }
  };

  if (
    teamsIsSuccess &&
    teamsResponse?.data !== undefined &&
    myPageInfoIsSuccess &&
    myPageInfoResponse?.data
  ) {
    return (
      <AdditionalInfoMain
        center={myPageInfoResponse.data.center}
        nickName={myPageInfoResponse.data.nickName}
        teams={teamsResponse.data}
        selectedTeam={selectedTeam}
        setSelectedTeam={setSelectedTeam}
        completeRegister={completeRegister}
      />
    );
  }

  return <div />; // TODO 스피너 등 로딩시 로직 처리 고려
};
