import { ProgramTrainingData } from "../type"

export const prepareUpdateFields = (training: ProgramTrainingData): Record<string, any> => {
    const { date, notification, is_done } = training.data.training.data || {}
  
    const updateFields: Partial<{
        'data.date': string
        'data.notification': string
        'data.is_done': boolean
      }> = {}
    if (date !== undefined) updateFields['data.date'] = date
    if (notification !== undefined) updateFields['data.notification'] = notification
    if (is_done !== undefined) updateFields['data.is_done'] = is_done
  
    return updateFields
  }