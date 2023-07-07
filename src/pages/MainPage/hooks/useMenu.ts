import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../../../react-query/queryKeys";
import Api from "../../../services/ApiService";
import { useAuthStore } from "../../../zustand";
import { MenuType } from "../../../model/MenuType";

async function getMenu(atk: string | null): Promise<MenuType[]> {
  const { data } = await Api.get<MenuType[]>("/thing", {}, {}, atk);
  return data;
}

export function useMenu(enabled: boolean): MenuType[] {
  const atk = useAuthStore((state) => state.atk);
  const fallback: MenuType[] = [];
  const { data = fallback } = useQuery<MenuType[]>(
    [queryKeys.menu],
    () => getMenu(atk),
    { enabled }
  );
  return data;
}
