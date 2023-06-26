import { useQuery } from "@tanstack/react-query";
import { ReservationRule } from "../../../model/ReservationType";
import Api from "../../../services/ApiService";

import { queryKeys } from "../../../react-query/constants";

async function getReservationRule(thingId: number): Promise<ReservationRule> {
  const { data } = await Api.get<ReservationRule>(`/thing/policy/${thingId}`);
  return data;
}

export function useReservationRule(
  thingId: number
): ReservationRule | undefined {
  const { data } = useQuery<ReservationRule>([queryKeys.reservation], () =>
    getReservationRule(thingId)
  );
  return data;
}
