import { MarkedDates } from "@Evolui/components/atoms/calendar/type"

interface HandleAlertButtonProps {
    previousSelectedDatesRef: React.MutableRefObject<MarkedDates | null>
}

export const handleAlertButton = ({previousSelectedDatesRef}: HandleAlertButtonProps): boolean => {

    if(previousSelectedDatesRef.current && Object.keys(previousSelectedDatesRef.current).length > 0){
        
        return false
    }

    return true
}