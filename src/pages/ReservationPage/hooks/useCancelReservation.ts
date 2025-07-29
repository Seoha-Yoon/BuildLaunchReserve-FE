import {
  UseMutateFunction,
  useMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { ReserveFormType } from "../../../model/ReservationType";
import Api from "../../../services/ApiService";
import { ReserveMutationProps } from "./useReserveThing";
import { queryKeys } from "../../../react-query";
import { useToastStore } from "../../../zustand";

async function cancelReservation(
  thingId: number | undefined,
  reserveForm: ReserveFormType
): Promise<ReserveFormType | null> {
  if (thingId) {
    const { data } = await Api.delete<ReserveFormType>(
      `/reserve/${thingId}/cancel`,
      reserveForm
    );
    return data;
  }
  return null;
}

export function useCancelReservation(): UseMutateFunction<
  ReserveFormType | null,
  unknown,
  ReserveMutationProps,
  unknown
> {
  const queryClient = useQueryClient();
  const { mutate } = useMutation(
    ({ thingId, reserveForm }: ReserveMutationProps) =>
      cancelReservation(thingId, reserveForm),
    {
      onSuccess: () => {
        queryClient.invalidateQueries([queryKeys.myPage]);
        // 예약 취소 성공 시 토스트 메시지 노출
        const { showToast } = useToastStore.getState();
        showToast("취소되었습니다", "success");
      },
    }
  );

  return mutate;
}
