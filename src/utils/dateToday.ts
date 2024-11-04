export const DateToday = () => {
  let today = new Date()
  let year = today.getFullYear()
  let month = today.getMonth() + 1
  let day = today.getDate()
  let newMonth = month < 10 ? '0' + month : month
  let newDay = day < 10 ? '0' + day : day
  let formattedDate = `${year}-${newMonth}-${newDay}`
  return formattedDate
}
