import { FC } from "react";
import { ReservationMain } from "../../components";
import { ReservationPageProps } from "./ReservationPage.type";
import { useReservationRule } from "./hooks/useReservationRule";

export const ReservationPage: FC<ReservationPageProps> = () => {
  const reservationRule = useReservationRule(1); // 현재는 안마의자 한개라 1로 고정
  return (
    <div>
      {reservationRule && <ReservationMain reservationRule={reservationRule} />}
    </div>
  );
};
