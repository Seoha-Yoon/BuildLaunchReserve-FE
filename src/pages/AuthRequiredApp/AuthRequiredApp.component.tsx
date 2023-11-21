import { PropsWithChildren, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { AuthRequiredAppProps } from "./AuthRequiredApp.type";
import { useReissueToken } from "./hooks";

// TODO not logged in app 없애야해..
export const AuthRequiredApp = ({
  // notLoggedInApp,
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
