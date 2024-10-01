import { Program, ProgramPopulate } from './type'

const API_URL = 'https://evolui.raceland-sa.com/api/programs'
const populateVar = '?populate=deep,10'
const YOUR_TOKEN =
  '2aa2fb5ff8ca065c49a901c9dd5770893f87983d42207398d7502ef70c1fe287b68fff5a69f928301313113e35f1526fa24a5aa3a2c0bb79692bcabff376461edb327ff0b161b0bcfd05dd15d4f36344a3bb15e4af3e0291a747bd55ab00137330292a62f552fa592915e807824b59d265911aa14d2254a194f5486e1ac30ef4'

// Function to obtain all programs
export const getPrograms = async ({
  populate,
}: {
  populate?: boolean
}): Promise<ProgramPopulate[] | Program[]> => {
  const fullUrl = `${API_URL}${populate ? populateVar : ''}`

  try {
    console.log('[PREV] [getPrograms]', { populate: populate })
    const response = await fetch(fullUrl, {
      headers: {
        Authorization: `Bearer ${YOUR_TOKEN}`,
      },
    })
    if (!response) {
      throw new Error('Error fetching programs')
    }
    const data = await response.json()
    console.log('[RESPONSE] [getPrograms]', data)
    return data.data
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

    const data = await response.json()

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
