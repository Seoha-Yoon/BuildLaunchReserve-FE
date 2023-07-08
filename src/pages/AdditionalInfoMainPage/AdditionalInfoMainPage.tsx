import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { AdditionalInfoMain } from "../../components";
import { useUserInfo, useTeams, useUpdateMemberTeamAtSignIn } from "./hooks";

export const AdditionalInfoMainPage = () => {
  const [selectedTeam, setSelectedTeam] = useState<string>("");
  const { response: userInfoResponse, isSuccess: userInfoIsSuccess } =
    useUserInfo(true);
  const { response: teamsResponse, isSuccess: teamsIsSuccess } = useTeams();
  const { refetch: updateTeamRefetch } = useUpdateMemberTeamAtSignIn({
    name: selectedTeam,
  });
  const navigate = useNavigate();

  const completeRegister = () => {
    if (selectedTeam === "") {
      alert("팀을 선택해주세요.");
    } else {
      updateTeamRefetch();
    }
  };

  useEffect(() => {
    if (userInfoResponse?.data.team !== null) {
      navigate(-1);
    }
  }, [userInfoResponse]);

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
