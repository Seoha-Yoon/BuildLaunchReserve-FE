import { UserInfoResponse } from "../../../pages";

export interface AdditionalInfoMainProps {
  selectedTeam: string | undefined;
  setSelectedTeam: React.Dispatch<React.SetStateAction<string>>;
  userInfo: UserInfoResponse;
  completeRegister: () => void;
}
