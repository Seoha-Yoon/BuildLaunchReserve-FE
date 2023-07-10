import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../../../react-query/queryKeys";
import Api from "../../../services/ApiService";
import { MenuType } from "../../../model/MenuType";

async function getMenu(): Promise<MenuType[]> {
  const { data } = await Api.get<MenuType[]>("/thing");
  return data;
}

export function useMenu(enabled: boolean): MenuType[] {
  const fallback: MenuType[] = [];
  const { data = fallback } = useQuery<MenuType[]>(
    [queryKeys.menu],
    () => getMenu(),
    { enabled }
  );
  return data;
}
