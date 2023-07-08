import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "../../../react-query/queryKeys";
import Api from "../../../services/ApiService";
import { useAuthStore } from "../../../zustand";
import { MenuType } from "../../../model/MenuType";

async function getMenu(atk: string | null): Promise<MenuType[]> {
  const { data } = await Api.get<MenuType[]>("/thing", {}, {}, atk);
  return data;
}

// 이 훅은 웹화면에 GNB에서 사용되기도 하고, 다른 컴포넌트들에서도 사용됨.
// GNB에서 사용할 경우 enabled = isLoggedIn 상태로 설정해서 로그인 시에만 쿼리가 실행되도록 하면 된다.
// 그외에 다른 컴포넌트에서 사용된 경우는 무조건 enabled를 true로 하여 컴포넌트 마운트 시 바로 쿼리가
// 실행되게 하여 atk가 없을 때 발생하는 에러를 자동으로 핸들링하게 함.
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
