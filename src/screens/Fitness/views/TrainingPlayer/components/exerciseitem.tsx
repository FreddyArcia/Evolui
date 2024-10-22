import { Image } from 'react-native'
import { testImg } from '@Evolui/constants'
import { ExercisesData } from '@Evolui/api/strapi/exercises/type'
import { Box, Column, Row, Text, switchColor } from '@Evolui/design-system'
import { useColorScheme } from '@Evolui/contexts'
import { SetData } from '@Evolui/api/strapi/training-isolateds/type'

export const ExerciseItem = ({
  set,
  exercise,
  nextItem,
}: {
  set: Partial<SetData>
  exercise: ExercisesData & {
    Alternative: [] | ExercisesData[]
  }
  nextItem?: boolean
}) => {
  const { colorScheme } = useColorScheme()

  const mainExercise = exercise.Main_exercise.data?.attributes
  const thumbnail = mainExercise?.Thumbnail.data?.attributes.formats.thumbnail.url
  const thumbnailFull = mainExercise?.Thumbnail.data?.attributes.url
  const sourceImgUri = thumbnail
    ? { uri: thumbnail }
    : thumbnailFull
      ? { uri: thumbnailFull }
      : testImg

  if (!exercise.Main_exercise.data) {
    return
  }

  return (
    <Row
      p={8}
      alignItems="center"
      style={[
        {
          gap: 16,
          width: '100%',
          borderRadius: 12,
        },
        nextItem && { backgroundColor: switchColor(colorScheme, 'body_secondary_bg') },
      ]}
    >
      <Column width={75} height={75} justifyContent="center" alignItems="center">
        <Image
          resizeMethod="resize"
          resizeMode="cover"
          source={sourceImgUri}
          style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 12 }}
        />
      </Column>
      <Column style={{ flex: 1 }}>
        {nextItem && <Text.Small style={{ lineHeight: 20 }}>A seguir</Text.Small>}
        <Text.Body style={{ lineHeight: 20 }}>{mainExercise?.Name}</Text.Body>
        <Box flexDirection="row" style={{ gap: 4 }}>
          <Text.Caption style={{ lineHeight: 20 }}>
            {exercise.repeats_by_sets} {exercise?.Type === 'Repeat' ? 'reps' : 'seg'}
          </Text.Caption>
          <Text.Caption style={{ lineHeight: 20 }}>•</Text.Caption>
          <Text.Caption style={{ lineHeight: 20 }}>{String(set.sets)} sets</Text.Caption>
        </Box>
      </Column>
    </Row>
  )
}
