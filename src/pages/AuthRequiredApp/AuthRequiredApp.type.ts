export interface AuthRequiredAppProps {
  // notLoggedInApp: JSX.Element;
  loggedInApp: JSX.Element;
  oidcLoginHandlerPath: string;
  oidcLoginHandlerComponent: JSX.Element;
}
