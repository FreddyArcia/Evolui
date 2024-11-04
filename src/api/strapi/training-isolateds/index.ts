import { TrainingIsolated, TrainingIsolatedPopulate, getTainingIsoResponse } from './type'

const API_URL = 'https://evolui.raceland-sa.com/api/training-isolateds'
const populateVar = '?populate=deep,10'
const YOUR_TOKEN =
  '2aa2fb5ff8ca065c49a901c9dd5770893f87983d42207398d7502ef70c1fe287b68fff5a69f928301313113e35f1526fa24a5aa3a2c0bb79692bcabff376461edb327ff0b161b0bcfd05dd15d4f36344a3bb15e4af3e0291a747bd55ab00137330292a62f552fa592915e807824b59d265911aa14d2254a194f5486e1ac30ef4'

// Function to obtain all training-isolateds
export const getTrainingIsolateds = async ({
  populate,
  createdBy,
}: {
  populate?: boolean
  createdBy?: number
}): Promise<TrainingIsolatedPopulate[] | TrainingIsolated[]> => {
  const fullUrl = `${API_URL}${populate ? populateVar + '&' : '?'}${createdBy ? 'createdBy=' + createdBy : ''}`

  try {
    console.log('[PREV] [getTrainingIsolateds]', {fullUrl: fullUrl, populate: populate, createdBy: createdBy })
    const response = await fetch(fullUrl, {
      headers: {
        Authorization: `Bearer ${YOUR_TOKEN}`,
      },
    })

    if (!response.ok) {
      throw new Error('Error fetching training isolateds')
    }

    const data = await response.json()
    console.log('[RESPONSE] [getTrainingIsolateds]', data)

    return data.data
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching training isolateds: ${error.message}`)
  }
}

// Function to obtain a training-isolated by ID
export const getTrainingIsolatedById = async ({
  id,
  populate,
}: {
  id: number
  populate?: boolean
}): Promise<TrainingIsolatedPopulate | TrainingIsolated> => {
  const fullUrl = `${API_URL}/${id}${populate ? populateVar : ''}`

  try {
    const response = await fetch(fullUrl)
    if (!response.ok) {
      throw new Error('Error fetching training isolated by ID')
    }
    const data = populate
      ? ((await response.json()) as TrainingIsolatedPopulate)
      : ((await response.json()) as TrainingIsolated)
    return data
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching training isolated by ID: ${error.message}`)
  }
}

// Function for updating a training-isolated
export const updateTrainingIsolated = async (id: number, data: any): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      throw new Error('Error updating training isolated')
    }
    const updatedData = await response.json()
    return updatedData
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error updating training isolated: ${error.message}`)
  }
}
// Function to obtain a program by its UUID
export const getTrainingIsoByUuid = async ({
  uuid,
  populate,
}: {
  uuid: string
  populate?: boolean
}): Promise<TrainingIsolatedPopulate | TrainingIsolated> => {
  const fullUrl = `${API_URL}${populate ? populateVar : '?'}&filters[uuid][$eq]=${uuid}`

  try {
    console.log('[PREV] [getTrainingIsoByUuid]', { uuid: uuid, populate: populate })
    const response = await fetch(fullUrl, {
      headers: {
        Authorization: `Bearer ${YOUR_TOKEN}`,
      },
    })
    if (!response.ok) {
      throw new Error('Error fetching program by UUID')
    }

    const data = (await response.json()) as getTainingIsoResponse
    console.log('[RESPONSE] [getTrainingIsoByUuid]', data)
    return data.data[0]
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching program by UUID: ${error.message}`)
  }
}