import { getPrograms } from '@Evolui/api/strapi/programs'
import { Program, ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { useState } from 'react'

export const useGetPrograms = ({ populate }: { populate?: boolean }) => {
  const [loading, setLoading] = useState<boolean>(false)
  const [error, setError] = useState<string | null>(null)
  const [programs, setPrograms] = useState<ProgramPopulate[] | Program[] | null>(null)

  const handleGetPrograms = async (createdBy?: number) => {
    setLoading(true)
    setError(null)
    try {
      const response = await getPrograms({ populate: populate, createdBy: createdBy })
      const data = populate
        ? ((await response) as ProgramPopulate[])
        : ((await response) as Program[])

      setPrograms(data)
      return data
    } catch (error) {
      setError((error as Error).message)
      return null
    } finally {
      setLoading(false)
    }
  }

  return {
    handleGetPrograms,
    programs,
    loading,
    error,
  }
}
