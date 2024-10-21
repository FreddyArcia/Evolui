import { getProgramActive } from '@Evolui/api/firestore/fitness'
import { GetProgramActiveReturn  } from '@Evolui/api/firestore/fitness/type'
import { Program, ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { AppStore, appStoreAtom } from '@Evolui/store'
import {
  CurrentActiveProgram,
  currentActiveProgramAtom,
} from '@Evolui/store/fitness/currentActiveProgram'
import { useAtom } from 'jotai'
import { useState } from 'react'
import { useGetProgramByUuid } from './useGetProgramByUuid'

export const useGetActiveProgram = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const [currentActiveProgram, setCurrentActiveProgram] = useAtom(currentActiveProgramAtom)

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [activeProgram, setActiveProgram] = useState<CurrentActiveProgram | null>(null)
  const { handleGetProgramByUuid, program } = useGetProgramByUuid({ populate: true })

  const handleGetActiveProgram = async (programs: ProgramPopulate[] | Program[] | null) => {
    setLoading(true)
    setError(null)

    if (!programs) {
      return null
    }

    try {
      const response = (await getProgramActive({
        user_uuid: appStore?.user?.user_uuid!,
      })) as GetProgramActiveReturn

      const program_uuid = response.programData.program_uuid

      if (program_uuid) {
        const filteredProgram = programs.find((program) => program.attributes.uuid === program_uuid)

        console.log(response.activeTrainings)

        const responseData = {
          activeProgram: filteredProgram as ProgramPopulate,
          numberOfWeeks: response.programData.number_of_weeks,
          level: response.programData.level,
          activeTraining: response.activeTrainings
        }

        setActiveProgram(responseData)
        setCurrentActiveProgram(responseData)
        return responseData
      } else {
        setError('No active program found.')
        return null
      }
    } catch (error) {
      setError((error as Error).message)
      return null
    } finally {
      setLoading(false)
    }
  }

  const removeActiveProgram = () => {
    setActiveProgram(null)
  }

  /* const handleForceJotaiData = async (program_uuid: string) => {
    setLoading(true)
    setError(null)
    setCurrentActiveProgram(null)

    if (!program_uuid) {
      return null
    }

    try {
      const response = (await getProgramByUUID({
        user_uuid: appStore?.user?.user_uuid!,
        program_uuid: program_uuid,
      })) as GetProgramActiveReturn

      const programFetched = await handleGetProgramByUuid(program_uuid) as ProgramPopulate
      console.log('[programFetched',programFetched)
      if (response && programFetched) {
        const responseData = {
          activeProgram: programFetched, 
          numberOfWeeks: response.programData.number_of_weeks,
          level: response.programData.level,
          history: response.histories,
        }

        setCurrentActiveProgram(responseData)
        return responseData
      }
    } catch (error) {
      setError((error as Error).message)
      return null
    } finally {
      setLoading(false)
    }
  }*/

  return {
    handleGetActiveProgram,
    removeActiveProgram,
    activeProgram,
    currentActiveProgram,
    /* handleForceJotaiData, */
  }
}
 