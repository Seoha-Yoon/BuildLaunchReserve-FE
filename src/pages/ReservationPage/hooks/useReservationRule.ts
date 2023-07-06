import { useQuery } from "@tanstack/react-query";
import { ReservationRule } from "../../../model/ReservationType";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query";
import { useAuthStore } from "../../../zustand";

async function getReservationRule(
  thingId: number,
  atk: string | null
): Promise<ReservationRule> {
  const { data } = await Api.get<ReservationRule>(
    `/thing/policy/${thingId}`,
    {},
    {},
    atk
  );
  return data;
}

export function useReservationRule(
  thingId: number
): ReservationRule | undefined {
  const atk = useAuthStore((state) => state.atk);
  const { data } = useQuery<ReservationRule>([queryKeys.reservation], () =>
    getReservationRule(thingId, atk)
  );
  return data;
}
