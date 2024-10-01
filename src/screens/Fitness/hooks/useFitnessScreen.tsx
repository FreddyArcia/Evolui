import { Challenges, Programs } from '@Evolui/screens/Home/components'
import { useEffect, useState } from 'react'
import { ProgramsList } from '../components/programs/programList'
import { useGetPrograms } from '@Evolui/hooks/api/programs'
import { Box } from '@Evolui/design-system'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export const useFitnessScreen = () => {
  const [step, setStep] = useState(0)
  const { handleGetPrograms, programs } = useGetPrograms({ populate: true })

  useEffect(() => {
    if (!programs) {
      handleGetPrograms()
    }
  }, [])

  const tabViewData = [
    {
      title: 'Programas',
      content: !programs ? <Box /> : <ProgramsList data={programs as ProgramPopulate[]} />,
    },
    {
      title: 'Desafios',
      content: <Challenges />,
    },
  ]
  
  return { step, setStep, tabViewData }
}
