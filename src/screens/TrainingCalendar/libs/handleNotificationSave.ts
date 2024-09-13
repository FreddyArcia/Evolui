import { Dispatch, SetStateAction } from "react";

export const handleNotificationSave = (selectedTime: string, setNotificationAlert: Dispatch<SetStateAction<string | null>>) => {
    setNotificationAlert(selectedTime);
    // console.log("Saved notification time: ", selectedTime);
}