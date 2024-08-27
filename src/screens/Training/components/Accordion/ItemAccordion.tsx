import { Box } from '@Evolui/design-system'
import { testImg } from '@Evolui/constants'
import { Image } from 'react-native'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { ItemList } from '@Evolui/components/atoms/ItemList'
import { useMemo, useState } from 'react'
import { AlternativeTraining, Exercise, RoundTraining } from '@Evolui/api/training/type'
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
  const alternativeSelected: AlternativeTraining | undefined = useMemo(() => {
    return exercise.alternative?.find((item) => item.is_selected)
  }, [exercise.alternative])
  const [isOpen, setIsOpen] = useState(false)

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
          restTime={0}
          round={round}
          onCallBack={() => {
            onCallBack(exerciseId, round.id, category)
            setIsOpen(!isOpen)
          }}
          needArrowIcon
          exercise={exercise}
          isActiveIcon={isOpen}
        />
      </Box>

      {itemOpen.exerciseId === exerciseId &&
        itemOpen.roundId === round.id &&
        itemOpen.category === category &&
        (!!alternativeSelected.resource?.thumbnail || !!alternativeSelected.resource?.video_thumbnail) && (
          <Box width={'100%'} height={320} p={8}>
            <Box borderRadius={12} overflow="hidden">
              {!!alternativeSelected.resource?.thumbnail &&
                !alternativeSelected.resource?.video_thumbnail && (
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
              {!!alternativeSelected.resource?.video_thumbnail && (
                <VideoPlayer
                  videoUri={alternativeSelected.resource?.video_thumbnail}
                  thumbnailUri={alternativeSelected.resource?.thumbnail!}
                />
              )}
            </Box>
          </Box>
        )}
    </Box>
  )
}
