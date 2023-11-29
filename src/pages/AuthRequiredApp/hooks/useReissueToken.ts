import { useQuery } from "@tanstack/react-query";
import jwtDecode from "jwt-decode";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query/queryKeys";
import {
  ReissueAtkRequestType,
  ReissueAtkResponseType,
} from "../../../services";
import { CLIENT_DEVICE_ID_KEY } from "../../../common/commonContants";
import { BuildLaunchJWT } from "../../../model/BuildLaunchJWT.type";
import { SECOND } from "../../../react-query";

const reissueToken = async () => {
  const clientDeviceId = localStorage.getItem(CLIENT_DEVICE_ID_KEY);
  const response = await Api.post<
    ReissueAtkResponseType,
    ReissueAtkRequestType
  >("/auth/reissue", { clientDeviceId });
  return response;
};

// TODO 로그인 로직 변경 사항 적용 후 useMutation 사용할 것
export const useReissueToken = (enabled: boolean) => {
  const {
    data: response,
    isSuccess,
    isError,
    error,
  } = useQuery({
    queryKey: [queryKeys.loginCheck],
    queryFn: () => reissueToken(),
    enabled,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    refetchInterval: (data) => {
      if (data === undefined) {
        return false;
      }
      const jwt = jwtDecode<BuildLaunchJWT>(data.data.accessToken);
      const atkLifeSpan = jwt.exp - jwt.iat;
      return Math.floor(atkLifeSpan * 0.9) * SECOND;
    },
    refetchIntervalInBackground: true,
  });

  return { response, isError, error, isSuccess };
};
