import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../../../react-query/queryKeys";
import Api from "../../../services/ApiService";
import { MenuType } from "../../../model/MenuType";
import { useAuthStore } from "../../../zustand";

async function getMenu(): Promise<MenuType[]> {
  const { data } = await Api.get<MenuType[]>("/thing");
  return data;
}

export function useMenu(): MenuType[] {
  const { isLoggedIn, atk } = useAuthStore();
  const fallback: MenuType[] = [];
  const { data = fallback } = useQuery<MenuType[]>(
    [queryKeys.menu],
    () => getMenu(),
    { enabled: isLoggedIn && atk !== null && atk.length > 0 }
  );
  return data;
}
