import { Box } from '@Evolui/design-system'
import { useMemo } from 'react'
import { TrainingStages } from '@Evolui/api/training/typeV2'
import { ItemGroup } from './itemGroup'
import { ItemOpenInt } from '../TrainingList'

export const Accordion = ({
  data,
  onCallBack,
  itemOpen,
}: {
  data: TrainingStages[]
  onCallBack: (exerciseId: number, roundId: number, category: string) => void
  itemOpen: ItemOpenInt
}) => {
  const accordionData: TrainingStages[] | null = useMemo(() => data, [data])


  if (!accordionData) {
    return
  }

  return (
    <Box style={{gap: 24}}>
      {accordionData.map((item: TrainingStages) => {
        return item.rounds.map((round) => {
          return (
            <ItemGroup
              key={round.id}
              round={round}
              category={item.category}
              itemOpen={itemOpen}
              onCallBack={onCallBack}
            />
          )
        })
      })}
    </Box>
  )
}
