import { ErrorHandlingComponent } from "./ErrorHandlingComponent";

export interface SlackLoginErrorHandlingComponentProps {}

export const SlackLoginErrorHandlingComponent = () => {
  const onClick = () => {
    window.location.href = "/";
  };

  return (
    <ErrorHandlingComponent
      message={[
        "슬랙으로 로그인 하던 중에 에러가 발생했습니다.",
        "메인으로 돌아갑니다.",
      ]}
      chipButton={{ label: "메인으로", onClick }}
    />
  );
};
