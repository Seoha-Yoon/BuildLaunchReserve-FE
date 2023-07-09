import { useQuery } from "@tanstack/react-query";
import { MenuType } from "../../../model/MenuType";
import Api from "../../../services/ApiService";
import { useAuthStore, useThingStore } from "../../../zustand";
import { queryKeys } from "../../../react-query";

async function getReservationMenu(
  thingId: number,
  atk: string | null
): Promise<MenuType> {
  const { data } = await Api.get<MenuType>(
    `/thing/${thingId}`,
    {},
    {
      Authorization: `Bearer ${atk || ""}`,
    }
  );
  return data;
}

export function useReservationMenu(thingId: number): MenuType | undefined {
  const { selectedThing } = useThingStore();
  const atk = useAuthStore((state) => state.atk);
  const { data } = useQuery<MenuType>(
    [queryKeys.menu, thingId],
    () =>
      getReservationMenu(
        selectedThing?.thingId ? selectedThing.thingId : thingId,
        atk
      ),
    // { useErrorBoundary: false }
  );
  return data;
}
