import { Box } from '@Evolui/design-system'
import { testImg } from '@Evolui/constants'
import { Image } from 'react-native'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { useMemo } from 'react'
import { AlternativeTraining, Exercise, RoundTraining } from '@Evolui/api/training/typeV2'
import { ItemOpenInt } from '../TrainingList'

export const ItemAccordion = ({
  exerciseId,
  category,
  exercise,
  round,
  itemOpen,
  onCallBack,
}: {
  exerciseId: number
  category: string
  exercise: Exercise
  round: RoundTraining
  itemOpen: ItemOpenInt
  onCallBack: (exerciseId: number, roundId: number, category: string) => void
}) => {
  const alternativeSelected: AlternativeTraining | undefined = useMemo(
    () => exercise.alternative?.find((item) => item.is_selected),
    [exercise.alternative]
  )

  if (!alternativeSelected) {
    return
  }
  return (
    <Box>
      <Box
        overflow="hidden"
        flexDirection="row"
        alignItems="center"
        style={{ gap: 8 }}
        justifyContent="space-between"
        width={'100%'}
      >
        <ItemList
          round={round}
          onCallBack={() => {
            onCallBack(exerciseId, round.id, category)
          }}
          isActiveItem={exercise.is_active!}
          needArrowIcon
          isActiveIcon={exercise.is_open}
          exercise={exercise}
        />
      </Box>

      {itemOpen.exerciseId === exerciseId &&
        itemOpen.roundId === round.id &&
        itemOpen.category === category &&
        (!!alternativeSelected.resource?.thumbnail || !!alternativeSelected.resource?.video) && (
          <Box width={'100%'} height={320} p={8}>
            <Box borderRadius={12} overflow="hidden">
              {!!alternativeSelected.resource?.thumbnail &&
                !alternativeSelected.resource?.video && (
                  <Image
                    resizeMethod="resize"
                    resizeMode="cover"
                    source={
                      alternativeSelected.resource?.thumbnail
                        ? { uri: alternativeSelected.resource?.thumbnail }
                        : testImg
                    }
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                )}
              {!!alternativeSelected.resource?.video && (
                <VideoPlayer
                  videoUri={alternativeSelected.resource?.video}
                  thumbnailUri={alternativeSelected.resource?.thumbnail!}
                />
              )}
            </Box>
          </Box>
        )}
    </Box>
  )
}
