import { Dispatch, SetStateAction } from "react"

export const handleNotificationSave = (
  selectedTime: string,
  setNotificationAlert: Dispatch<SetStateAction<string | null>>
): void => {

  //console.log(selectedTime)
  setNotificationAlert(selectedTime)
}
