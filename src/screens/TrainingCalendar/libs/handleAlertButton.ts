import { MarkedDates } from "@Evolui/components/atoms/calendar/type"

/* 
Verifies if there is any date currently selected, controlling the enabling or disabling of the notification bell icon.
Outputs a boolean value resulting from the evaluation 
*/

interface HandleAlertButtonProps {
    previousSelectedDatesRef: React.MutableRefObject<MarkedDates | undefined>
}

export const handleAlertButton = ({previousSelectedDatesRef}: HandleAlertButtonProps): boolean => {

    if(previousSelectedDatesRef.current && Object.keys(previousSelectedDatesRef.current).length > 0){
        
        return false
    }

    return true
}