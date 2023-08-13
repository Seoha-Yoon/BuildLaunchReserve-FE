import { useQuery } from "@tanstack/react-query";
import { Thing } from "../../../model/ReservationType";
import Api from "../../../services/ApiService";
import { queryKeys } from "../../../react-query";
import { useAuthStore, useThingStore } from "../../../zustand";

async function getReservationRule(thingId: number): Promise<Thing> {
  const { data } = await Api.get<Thing>(`/thing/policy/${thingId}`);
  return data;
}

export function useReservationRule(thingId: number): Thing | undefined {
  const { isLoggedIn, atk } = useAuthStore();
  const { selectedThing } = useThingStore();
  const { data } = useQuery<Thing>(
    [queryKeys.reservation],
    () =>
      getReservationRule(
        selectedThing?.thingId ? selectedThing.thingId : thingId
      ),
    {
      enabled: isLoggedIn && atk !== null && atk.length > 0,
    }
  );
  return data;
}
