import { useQuery } from "@tanstack/react-query";
import { MenuType } from "../../../model/MenuType";
import { queryKeys } from "../../../react-query/constants";
import Api from "../../../services/ApiService";

async function getMenu(): Promise<MenuType[]> {
  const { data } = await Api.get<MenuType[]>("/thing");
  return data;
}

export function useMenu(): MenuType[] {
  const fallback: MenuType[] = [];
  const { data = fallback } = useQuery<MenuType[]>([queryKeys.menu], getMenu);
  return data;
}
