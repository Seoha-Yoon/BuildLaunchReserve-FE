import { PropsWithChildren, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthRequiredAppProps } from "./AuthRequiredApp.type";
import { useReissueToken } from "./hooks";

// todo 여기서는 refactoring 할거 없나?
export const AuthRequiredApp = ({
  loggedInApp,
  oidcLoginHandlerPath,
  oidcLoginHandlerComponent,
}: PropsWithChildren<AuthRequiredAppProps>): JSX.Element => {
  const location = useLocation();
  const navigate = useNavigate();
  const { isError, isSuccess } = useReissueToken(
    location.pathname !== oidcLoginHandlerPath
  );

  useEffect(() => {
    if (isSuccess) {
      navigate(`${window.location.pathname}${window.location.search}`);
    }
  }, [isSuccess]);

  if (location.pathname === oidcLoginHandlerPath) {
    return oidcLoginHandlerComponent;
  }

  if (!isError && !isSuccess) {
    return <div />;
  }

  if (isSuccess) {
    return loggedInApp;
  }

  return <div />;
};
