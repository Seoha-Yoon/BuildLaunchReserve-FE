import { TeamInfo } from "../../../pages";

export interface AdditionalInfoMainProps {
  selectedTeam: string | undefined;
  setSelectedTeam: React.Dispatch<React.SetStateAction<string>>;
  center: string;
  nickName: string;
  teams: TeamInfo[];
  completeRegister: () => void;
}
