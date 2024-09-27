import { TrainingIsolated, TrainingIsolatedPopulate } from './type'

const API_URL = 'https://evolui.raceland-sa.com/api/training-isolateds'
const populateVar = '?populate=deep,10'

// Function to obtain all training-isolateds
export const getTrainingIsolateds = async ({
  populate,
}: {
  populate?: boolean
}): Promise<TrainingIsolatedPopulate[] | TrainingIsolated[]> => {
  const fullUrl = `${API_URL}${populate ? populateVar : ''}`
  try {
    const response = await fetch(fullUrl)
    if (!response.ok) {
      throw new Error('Error fetching training isolateds')
    }

    const data = populate
      ? ((await response.json()) as TrainingIsolatedPopulate[])
      : ((await response.json()) as TrainingIsolated[])

    return data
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
