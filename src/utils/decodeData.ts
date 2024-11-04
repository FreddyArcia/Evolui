import { Timestamp } from "firebase/firestore";

export function decodeData(date: any): { uxDate: string; databaseDate: string } {
    // Si es un objeto con seconds y nanoseconds, convertirlo a Timestamp y luego a Date
    if (date.seconds && date.nanoseconds) {
      date = new Timestamp(date.seconds, date.nanoseconds).toDate()
    }
  
    // Verificar que date es un objeto Date válido
    if (date instanceof Date && !isNaN(date.getTime())) {
      const day = String(date.getDate()).padStart(2, '0')
      const month = String(date.getMonth() + 1).padStart(2, '0')
      const year = date.getFullYear()
  
      const uxDate = `${day}/${month}/${year}`
      const databaseDate = `${year}-${month}-${day}`
      return { uxDate, databaseDate }
    } else {
      throw new Error('Invalid date value')
    }
  }