import { useEffect, useState } from "react";

export function useDispatchDate({ daysToDispatch = 2 }) {
  const [dispatchDate, setDispatchDate] = useState("");
  useEffect(() => {
    const today = new Date();
    const date = new Date();
    date.setDate(today.getDate() + daysToDispatch);
    const options = { day: "numeric", month: "short", weekday: "long" };
    const formatedDate = date.toLocaleDateString("en-us", options);
    setDispatchDate(formatedDate);
  }, [daysToDispatch]);
  return dispatchDate;
}
