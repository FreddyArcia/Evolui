import { MarkedDates } from '@Evolui/components/atoms/calendar/type'

export const handleDataToMarkedDate = (
  data: { date: string; notification: string }[]
): { dates: MarkedDates; notification: string } => {
  const dates = data.reduce((acc, entry) => {
    if (entry.date) {
      const newDate: string | undefined = entry.date

      acc[newDate] = {
        selected: true,
        selected_color: '#67645E',
      }
    }
    return acc
  }, {} as MarkedDates)

  const notificationEntry = data.find(
    (entry) => entry.notification && entry.notification.length > 0
  )

  const notification = notificationEntry ? notificationEntry.notification : ''

  return { dates, notification }
}
