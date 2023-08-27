export interface AdditionalInfoMainProps {
  selectedTeam: string | undefined;
  setSelectedTeam: React.Dispatch<React.SetStateAction<string>>;
  center: string;
  nickName: string;
  completeRegister: () => void;
}
