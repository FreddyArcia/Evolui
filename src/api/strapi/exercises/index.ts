import { ExerciseData } from './type'

const API_URL = 'https://evolui.raceland-sa.com/api/Exercises'
const populateVar = '?populate=deep,10'
const YOUR_TOKEN =
  '2aa2fb5ff8ca065c49a901c9dd5770893f87983d42207398d7502ef70c1fe287b68fff5a69f928301313113e35f1526fa24a5aa3a2c0bb79692bcabff376461edb327ff0b161b0bcfd05dd15d4f36344a3bb15e4af3e0291a747bd55ab00137330292a62f552fa592915e807824b59d265911aa14d2254a194f5486e1ac30ef4'

// Function to obtain all programs
export const getExercises = async (): Promise<Array<ExerciseData>> => {
  const fullUrl = `${API_URL}${populateVar}`

  try {
    const response = await fetch(fullUrl, {
      headers: {
        Authorization: `Bearer ${YOUR_TOKEN}`,
      },
    })
    if (!response) {
      throw new Error('Error fetching programs')
    }
    const data = await response.json()
    console.log('[RESPONSE] [getExercises]', data)
    return data.data
  } catch (error: any) {
    console.error(error)
    throw new Error(`Error fetching programs: ${error.message}`)
  }
}
