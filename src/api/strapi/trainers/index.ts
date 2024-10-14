import { Trainer, TrainerPopulate, getTrainingIsoResponse } from './type'

const API_URL = 'https://evolui.raceland-sa.com/api/trainer-profiles'
const populateVar = '?populate=deep,10'
const YOUR_TOKEN =
  '2aa2fb5ff8ca065c49a901c9dd5770893f87983d42207398d7502ef70c1fe287b68fff5a69f928301313113e35f1526fa24a5aa3a2c0bb79692bcabff376461edb327ff0b161b0bcfd05dd15d4f36344a3bb15e4af3e0291a747bd55ab00137330292a62f552fa592915e807824b59d265911aa14d2254a194f5486e1ac30ef4'

// Function to obtain all programs
export const getTrainers = async ({
  populate,
}: {
  populate?: boolean
}): Promise<TrainerPopulate[] | Trainer[]> => {
  const fullUrl = `${API_URL}${populate ? populateVar : ''}`

  try {
    console.log('[PREV] [getTrainers]', { populate: populate })
    const response = await fetch(fullUrl, {
      headers: {
        Authorization: `Bearer ${YOUR_TOKEN}`,
      },
    })
    if (!response) {
      throw new Error('Error fetching programs')
    }
    const data = await response.json()
    console.log('[RESPONSE] [getTrainers]', data)
    return data.data
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching programs: ${error.message}`)
  }
}

// Function to obtain a program by its ID
export const getTrainerById = async ({
  id,
  populate,
}: {
  id: string
  populate?: boolean
}): Promise<TrainerPopulate | Trainer> => {
  const fullUrl = `${API_URL}/${id}${populate ? populateVar : ''}`

  try {
    console.log('[PREV] [getTrainerById]', { id: id, populate: populate })
    const response = await fetch(fullUrl, {
      headers: {
        Authorization: `Bearer ${YOUR_TOKEN}`,
      },
    })
    if (!response.ok) {
      throw new Error('Error fetching program by ID')
    }

    const data = await response.json()
    console.log('[RESPONSE] [getTrainerById]', data)
    return data
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching program by ID: ${error.message}`)
  }
}
// Function to obtain a program by its UUID
export const getTrainerByUuid = async ({
  uuid,
  populate,
}: {
  uuid: string
  populate?: boolean
}): Promise<TrainerPopulate | Trainer> => {
  const fullUrl = `${API_URL}${populate ? populateVar : '?'}&filters[uuid][$eq]=${uuid}`

  try {
    console.log('[PREV] [getTrainerByUuid]', { uuid: uuid, populate: populate })
    const response = await fetch(fullUrl, {
      headers: {
        Authorization: `Bearer ${YOUR_TOKEN}`,
      },
    })
    if (!response.ok) {
      throw new Error('Error fetching program by UUID')
    }

    const data = (await response.json()) as getTrainingIsoResponse
    console.log('[RESPONSE] [getTrainerByUuid]', data)
    return data.data[0]
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching program by UUID: ${error.message}`)
  }
}
