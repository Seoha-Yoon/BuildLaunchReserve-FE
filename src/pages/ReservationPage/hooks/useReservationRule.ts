import { useQuery } from "@tanstack/react-query";
import { Thing } from "../../../model/ReservationType";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query";
import { useAuthStore, useThingStore } from "../../../zustand";

async function getReservationRule(
  thingId: number,
  atk: string | null
): Promise<Thing> {
  const { data } = await Api.get<Thing>(
    `/thing/policy/${thingId}`,
    {},
    {},
    atk
  );
  return data;
}

export function useReservationRule(thingId: number): Thing | undefined {
  const { selectedThing } = useThingStore();
  const atk = useAuthStore((state) => state.atk);
  const { data } = useQuery<Thing>([queryKeys.reservation], () =>
    getReservationRule(
      selectedThing?.thingId ? selectedThing.thingId : thingId,
      atk
    )
  );
  return data;
}
