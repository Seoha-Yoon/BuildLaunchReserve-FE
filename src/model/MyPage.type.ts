export interface Reservation {
  thingId: string;
  reservationDate: string;
  reservationStartTime: string;
  reservationEndTime: string;
  thingImageUrl: string;
  reservationLabel: string;
}

export interface UseMyPageResponseType {
  monthlyReservation: Reservation[];
  scheduledReservation: Reservation[];
}
