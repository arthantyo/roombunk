import { useMemo, useState } from "react";

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function tomorrowIso() {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

export function useBooking() {
  const [checkInDate, setCheckInDate] = useState(todayIso());
  const [checkOutDate, setCheckOutDate] = useState(tomorrowIso());
  const [adults, setAdults] = useState(1);
  const [childrenCount, setChildrenCount] = useState(0);
  const [infants, setInfants] = useState(0);
  const [pets, setPets] = useState(false);

  const nights = useMemo(() => {
    const start = new Date(checkInDate);
    const end = new Date(checkOutDate);
    const diff = (end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24);
    return diff > 0 ? diff : 0;
  }, [checkInDate, checkOutDate]);

  const handleCheckInChange = (value: string) => {
    setCheckInDate(value);

    const selected = new Date(`${value}T00:00:00`);
    const currentCheckout = new Date(`${checkOutDate}T00:00:00`);

    if (currentCheckout <= selected) {
      const nextDay = new Date(selected);
      nextDay.setDate(nextDay.getDate() + 1);
      setCheckOutDate(nextDay.toISOString().slice(0, 10));
    }
  };

  return {
    checkInDate,
    checkOutDate,
    adults,
    childrenCount,
    infants,
    pets,
    minCheckInDate: todayIso(),
    nights,
    onCheckInChange: handleCheckInChange,
    onCheckOutChange: setCheckOutDate,
    onAdultsChange: setAdults,
    onChildrenChange: setChildrenCount,
    onInfantsChange: setInfants,
    onPetsChange: setPets,
  };
}
