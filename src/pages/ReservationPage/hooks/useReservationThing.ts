import { useQuery } from "@tanstack/react-query";
import { MenuType } from "../../../model/MenuType";
import Api from "../../../services/ApiService";
import { useThingStore } from "../../../zustand";
import { queryKeys } from "../../../react-query";

async function getReservationMenu(thingId: number): Promise<MenuType> {
  const { data } = await Api.get<MenuType>(`/thing/${thingId}`);
  return data;
}

export function useReservationMenu(thingId: number): MenuType | undefined {
  const { selectedThing } = useThingStore();
  const { data } = useQuery<MenuType>(
    [queryKeys.menu, thingId],
    () =>
      getReservationMenu(
        selectedThing?.thingId ? selectedThing.thingId : thingId
      )
    // { useErrorBoundary: false }
  );
  return data;
}
