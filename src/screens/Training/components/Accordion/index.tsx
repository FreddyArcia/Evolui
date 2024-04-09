import { TrainingStageType } from '@Evolui/api/training/type'
import { Box } from '@Evolui/design-system'
import { useEffect, useMemo, useState } from 'react'
import { ItemAccordion } from './ItemAccordion'

export const Accordion = ({data}:{data: TrainingStageType[]}) => {
  const [accorfionState, setAccorfionState] = useState(0)
  const accordionData: TrainingStageType[] | null = useMemo(() => data, [data])
  useEffect(() => {
    if (accordionData) {
      console.log(accordionData)
    }
  }, [accordionData])
  if (!accordionData) {
    return
  }
  return (
    <Box>
      {accordionData.map((item: TrainingStageType) => {
        return (
          <Box key={item.id}>
            <ItemAccordion
              id={item.id}
              setAccorfionState={setAccorfionState}
              accorfionState={accorfionState}
              data={item}
            />
          </Box>
        )
      })}
    </Box>
  )
}
