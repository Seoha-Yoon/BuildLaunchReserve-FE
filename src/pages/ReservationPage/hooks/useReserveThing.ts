import { useNavigate } from "react-router-dom";
import { UseMutateFunction, useMutation } from "@tanstack/react-query";

import Api from "../../../services/ApiService";
import { useAuthStore, useReserveCompleteStore } from "../../../zustand";
import { ReserveFormType } from "../../../model/ReservationType";

async function reserveThing(
  thingId: number | undefined,
  reserveForm: ReserveFormType,
  atk: string | null
): Promise<ReserveFormType | null> {
  if (thingId) {
    const { data } = await Api.post<null, ReserveFormType>(
      `/reserve/${thingId}`,
      reserveForm,
      atk
    );
    return data;
  }
  return null;
}

export interface ReserveMutationProps {
  thingId: number | undefined;
  reserveForm: ReserveFormType;
}

export function useReserveThing(): UseMutateFunction<
  ReserveFormType | null,
  unknown,
  ReserveMutationProps,
  unknown
> {
  const { atk } = useAuthStore();
  const navigate = useNavigate();
  const { setReserveCompleteInfo } = useReserveCompleteStore();
  const { mutate } = useMutation(
    ({ thingId, reserveForm }: ReserveMutationProps) =>
      reserveThing(thingId, reserveForm, atk),
    {
      onSuccess: (data) => {
        setReserveCompleteInfo(data);
        navigate("/reservation/complete");
      },
    }
  );

  return mutate;
}
