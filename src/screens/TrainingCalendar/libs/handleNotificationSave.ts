import { Dispatch, SetStateAction } from 'react'

/* 
Handles the set of the notification alert based on the selected time
*/

export const handleNotificationSave = (
  selectedTime: string,
  setNotificationAlert: Dispatch<SetStateAction<string | null>>
): void => {
  setNotificationAlert(selectedTime)
  // console.log("Saved notification time: ", selectedTime);
}
