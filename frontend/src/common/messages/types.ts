import type { ReservationStatus } from "../../api/types";

export type Conversation = {
  reservationStatus: ReservationStatus;
  id: string;
  listingId?: number;
  checkOutDate?: string;
  title: string;
  propertyName?: string;
  dates: string;
  checkInTime: string;
  checkOutTime: string;
  preview: string;
  avatar: string;
  unread?: boolean;
};

export type Message = {
  id: string;
  sender: "host" | "guest";
  text: string;
  time: string;
};
