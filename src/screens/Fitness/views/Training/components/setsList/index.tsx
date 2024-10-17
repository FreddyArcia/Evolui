import { SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { Box, Text } from '@Evolui/design-system'
import { FlashList } from '@shopify/flash-list'
import { View } from 'react-native'

export const SetsList = ({ sets }: { sets: Array<Partial<SetData>> }) => {
  if (!sets) {
    return
  }

  return (
    <Box style={{ width: '100%' }}>
      {sets.map((set: Partial<SetData>, setIndex) => {
        return (
          <Box key={setIndex + 1}>
            {set.Exercise?.map((exercise, exIndex) => {
                console.log('(exercise)', exercise)
              if (!exercise.Main_exercise.data) {
                return
              }
              return (
                <Box key={exIndex + 1}>
                  <Text>{exercise.Main_exercise.data.attributes.Name}</Text>
                </Box>
              )
            })}
          </Box>
        )
      })}
    </Box>
  )
}
