import { getProgramActive, GetProgramActiveReturn } from '@Evolui/api/firestore/fitness'
import { Program, ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { AppStore, appStoreAtom } from '@Evolui/store'
import { useAtom } from 'jotai'
import { useEffect, useState } from 'react'
import { useGetProgramByUuid } from './useGetProgramByUuid'

export const useGetActiveProgram = () => {
  const [appStore] = useAtom<AppStore | null>(appStoreAtom)
  const { handleGetProgramByUuid, program } = useGetProgramByUuid({ populate: true })

  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [activeProgram, setActiveProgram] = useState<ProgramPopulate | undefined>(undefined)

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

      const program_uuid = response.program_uuid

      if (program_uuid) {

        const filteredProgram = programs.find(program => program.attributes.uuid === program_uuid)
        console.log("ACTIVE PROGRAM: ", filteredProgram)
        setActiveProgram(filteredProgram as ProgramPopulate)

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

  useEffect(() => {
    if (program) {
      console.log('ACTIVE PROGRAM', program)
      setActiveProgram(program)
    }
  }, [program])

  return {
    handleGetActiveProgram,
    activeProgram,
  }
}
