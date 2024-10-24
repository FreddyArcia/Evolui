import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
import { ExercisesData } from '@Evolui/api/strapi/exercises/type'
import { Box, Column, Icon, Row, Text, addAlphaToColor, switchColor } from '@Evolui/design-system'
import { TrainingContext, useColorScheme } from '@Evolui/contexts'
import VideoPlayer from '@Evolui/components/atoms/Videos'
import { useContext, useEffect, useState } from 'react'
import { SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { ItemOpen } from './setItem'
import { useExercise } from '../../hooks/useExercise'

export const ExerciseItem = ({
  set,
  setIndex,
  itemOpen,
  exercise,
  exIndex,
  nList,
  training_uuid,
}: {
  set: Partial<SetData>
  exercise: ExercisesData & {
    Alternative: [] | ExercisesData
  }
  exIndex: number
  setIndex: number
  itemOpen: ItemOpen | null
  nList: number
  training_uuid: string
}) => {
  const { colorScheme } = useColorScheme()
  const [isOpen, setIsOpen] = useState(false)
  const { stagesData } = useContext(TrainingContext)
  const mainExercise = exercise.Main_exercise.data?.attributes

  const { addNewRecord, itemActivated, exerciseActive } = useExercise({
    stagesData,
    exercise_uuid: mainExercise?.uuid!,
    training_uuid: training_uuid,
  })

  useEffect(() => {
    console.log('[itemActivated]', itemActivated)
    if (
      itemOpen &&
      itemOpen.nList === nList &&
      itemOpen.exIndex === exIndex &&
      itemOpen.setIndex === setIndex
    ) {
      setIsOpen(true)
    } else {
      setIsOpen(false)
    }
  }, [itemOpen])

  const videoThumbnailUrl = mainExercise?.video_thumbnail.data.attributes.url
  const thumbnail = mainExercise?.Thumbnail.data?.attributes.formats.thumbnail.url
  const thumbnailFull = mainExercise?.Thumbnail.data?.attributes.url
  const sourceImgUrl = thumbnailFull || testImg
  const sourceImgUri = thumbnail
    ? { uri: thumbnail }
    : thumbnailFull
      ? { uri: thumbnailFull }
      : testImg

  if (!exercise.Main_exercise.data) {
    return
  }

  return (
    <Box key={exIndex + 1}>
      {exIndex !== 0 && (
        <Box
          mx={8}
          style={{
            borderBottomWidth: 1,
            borderColor: addAlphaToColor(switchColor(colorScheme, 'body_primary_border'), 30),
          }}
        />
      )}
      <Box>
        <Row
          style={{ gap: 4, borderRadius: 11 }}
          alignItems="stretch"
          justifyContent="space-between"
          backgroundColor={
            exerciseActive ? switchColor(colorScheme, 'tab_secondary_bg') : undefined
          }
          p={8}
        >
          <Column flex={1}>
            <Row alignItems="center" style={{ gap: 8, width: '100%', flex: 1, height: 75 }}>
              <Column width={75} height={75} justifyContent="center" alignItems="center">
                <Image
                  resizeMethod="resize"
                  resizeMode="cover"
                  source={sourceImgUri}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }}
                />
              </Column>
              <Column opacity={1} style={{ flex: 1 }}>
                <Text.Body>{exercise.Main_exercise.data.attributes.Name}</Text.Body>
                <Box flexDirection="row" style={{ gap: 4 }}>
                  <Text.Caption>
                    {exercise.repeats_by_sets} {exercise?.Type === 'Repeat' ? 'reps' : 'seg'}
                  </Text.Caption>
                  <Text.Caption>•</Text.Caption>
                  <Text.Caption>{String(set.sets)} sets</Text.Caption>
                </Box>
              </Column>
            </Row>
          </Column>
          <Column width={40} opacity={1} alignItems="center" justifyContent="center">
            {isOpen ? (
              <Icon name="arrow-up-s-line" size={24} />
            ) : (
              <Icon name="arrow-down-s-line" size={24} />
            )}
          </Column>
        </Row>
        {isOpen && (
          <Box width={'100%'} height={320} p={8}>
            <Box borderRadius={12} overflow="hidden">
              {!videoThumbnailUrl ? (
                <Image
                  resizeMethod="resize"
                  resizeMode="cover"
                  source={sourceImgUri}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              ) : (
                <VideoPlayer
                  isPlay={true}
                  videoUri={videoThumbnailUrl}
                  thumbnailUri={sourceImgUrl}
                />
              )}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  )
}
