import { useQuery } from "@tanstack/react-query";
import { ReservationStatus } from "../../../model/ReservationType";
import { SECOND, queryKeys } from "../../../react-query";
import { useAuthStore } from "../../../zustand";
import { getReservationStatus } from "../../ReservationPage";

// 현재 안마의자만 서비스 중이므로 사용상태 조회 API 호출에 필요한 thing id는 안마의자의 thing id로 하드코딩함
const MASSAGE_CHAIR_THING_ID = 1;

// TODO 이거 나름 실시간?으로 업데이트 되야하는데.. 30분간격으로?
export const useCurrentUseStatus = () => {
  const { isLoggedIn, atk } = useAuthStore(); // TODO change this to hook that will be introduced in another PR
  const currDate = new Date();
  const year = currDate.getFullYear();
  const month = currDate.getMonth() + 1;
  const day = currDate.getDate();
  const currHourMinute = currDate.toLocaleTimeString().split(" ").at(0);

  const { data: reservations } = useQuery<ReservationStatus>(
    [queryKeys.currentUseStatus, year, month, day],
    () =>
      getReservationStatus(
        MASSAGE_CHAIR_THING_ID,
        year.toString(),
        month.toString(),
        day.toString()
      ),
    {
      enabled: isLoggedIn && atk !== null && atk.length > 0,
      refetchInterval: 30 * SECOND,
      refetchIntervalInBackground: true,
    }
  );

  const currentReservation = reservations?.reservedDtoList.find(
    (reservation) => {
      if (currHourMinute !== undefined) {
        return (
          reservation.startTime <= currHourMinute &&
          currHourMinute <= reservation.endTime
        );
      }
      return false;
    }
  );

  return currentReservation !== undefined;
};
