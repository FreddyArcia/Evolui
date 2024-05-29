import { RoundTraining, TrainingCategory } from '@Evolui/api/training/typeV2'
import { Box, addAlphaToColor, shadows, switchColor } from '@Evolui/design-system'
import { ItemAccordion } from './ItemAccordion'
import { useColorScheme } from '@Evolui/contexts'
import { ItemOpenInt } from '../TrainingList'

export const ItemGroup = ({
  round,
  category,
  itemOpen,
  onCallBack,
}: {
  round: RoundTraining
  category: TrainingCategory
  itemOpen: ItemOpenInt
  onCallBack: (exerciseId: number, roundId: number, category: string) => void
}) => {
  const { colorScheme } = useColorScheme()

  return (
    <Box
      style={{
        overflow: 'hidden',
        backgroundColor: switchColor(colorScheme, 'body_primary_bg'),
        borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 30),
        borderWidth: 1,
        borderRadius: 12,
      }}
      {...shadows['1']}
    >
      {round.exercises?.map((exercise, index) => {
        if (!round.exercises) {
          return
        }
        return (
          <Box key={`${exercise.id}_${index + 1}`}>
            <ItemAccordion
              round={round}
              category={category}
              itemOpen={itemOpen}
              onCallBack={onCallBack}
              exerciseId={exercise.id}
              exercise={exercise}
            />
            {index < round.exercises.length - 1 && round.exercises.length > 0 && (
              <Box
                mx={8}
                style={{
                  borderBottomWidth: 1,
                  borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 30),
                }}
              />
            )}
          </Box>
        )
      })}
    </Box>
  )
}
