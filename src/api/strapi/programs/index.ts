import { Program, ProgramPopulate } from './type'

const API_URL = 'https://evolui.raceland-sa.com/api/programs'
const populateVar = '?populate=deep,10'

// Function to obtain all programs
export const getPrograms = async ({
  populate,
}: {
  populate?: boolean
}): Promise<ProgramPopulate[] | Program[]> => {
  const fullUrl = `${API_URL}${populate ? populateVar : ''}`

  try {
    const response = await fetch(fullUrl)
    if (!response.ok) {
      throw new Error('Error fetching programs')
    }
    const data = populate
      ? ((await response.json()) as ProgramPopulate[])
      : ((await response.json()) as Program[])
    return data
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching programs: ${error.message}`)
  }
}

// Function to obtain a program by its ID
export const getProgramById = async ({
  id,
  populate,
}: {
  id: number
  populate?: boolean
}): Promise<any> => {
  const fullUrl = `${API_URL}/${id}${populate ? populateVar : ''}`

  try {
    const response = await fetch(fullUrl)
    if (!response.ok) {
      throw new Error('Error fetching program by ID')
    }
    const data = populate
      ? ((await response.json()) as ProgramPopulate)
      : ((await response.json()) as Program)
    return data
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching program by ID: ${error.message}`)
  }
}

// Function to update a program
export const updateProgram = async (id: number, data: any): Promise<any> => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
    if (!response.ok) {
      throw new Error('Error updating program')
    }
    const updatedData = await response.json()
    return updatedData
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error updating program: ${error.message}`)
  }
}
