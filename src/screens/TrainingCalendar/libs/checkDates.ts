import { MarkedDates } from '@Evolui/components/atoms/calendar/type'

/* 
Helper function that receives two objects, to evaluate if two different set of dates are equal:
- checks if both exist
- check if at least one of them don't exist
- compare the result of JSON.stringify() of both objects

Outputs a boolean value resulting from the evaluation 
*/

interface CheckDatesProps {
  dates1: MarkedDates | undefined
  dates2: MarkedDates | undefined
}

export const checkDates = ({ dates1, dates2 }: CheckDatesProps): boolean => {
  if (!dates1 && !dates2) {
    return true
  }
  if (!dates1 || !dates2) {
    return false
  }
  return JSON.stringify(dates1) === JSON.stringify(dates2)
}
