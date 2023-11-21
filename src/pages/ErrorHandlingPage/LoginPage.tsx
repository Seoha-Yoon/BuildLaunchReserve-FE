import { ConditionalHeaderRequiredTemplate, HashModal } from "../../components";
import { SlackLoginPage } from "../SlackLoginPage";

export const LoginPage = () => (
  <>
    <HashModal />
    <ConditionalHeaderRequiredTemplate isLoginPage />
    <SlackLoginPage />
  </>
);
