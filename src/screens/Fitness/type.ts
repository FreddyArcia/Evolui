import { Timestamp } from "firebase/firestore"

export interface NotificationData {
    user_uuid: string
    title: string
    body: string
    date: string
    hour: string
    isRecurring: boolean
    uuid: string
    recurringInterval?: any // METER TIPO APROPRIADO
    status?: string
    created_at?: Timestamp
    updated_at?: Timestamp
    training_uuid?: string
}

export interface NotificationFitness {
    program_uuid: string
    notification_data: NotificationData
}

export interface NotificationDataUpdate {
    notification_uuid: string
    data?: NotificationData
}