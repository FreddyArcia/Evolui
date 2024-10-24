import { Box, addAlphaToColor, shadows, switchColor } from '@Evolui/design-system'
import { Pressable } from 'react-native'
import { SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { useColorScheme } from '@Evolui/contexts'
import { ExerciseItem } from './exerciseitem'
import { Dispatch, SetStateAction, useState } from 'react'
import { ExercisesData } from '@Evolui/api/strapi/exercises/type'

export interface ItemOpen {
  setIndex: number
  exIndex: number
  nList: number
}

export const SetItem = ({
  set,
  setIndex,
  nList,
  setItemOpen,
  itemOpen,
  training_uuid,
}: {
  set: Partial<SetData>
  setIndex: number
  nList: number
  setItemOpen: Dispatch<SetStateAction<ItemOpen | null>>
  itemOpen: ItemOpen | null
  training_uuid: string
}) => {
  const { colorScheme } = useColorScheme()

  const handleOnPress = (dataSelected: ItemOpen) => {
    const { setIndex: selectedSet, exIndex: selectedEx, nList: selevtedNList } = dataSelected
    if (
      itemOpen &&
      selectedSet === itemOpen.setIndex &&
      selectedEx === itemOpen.exIndex &&
      selevtedNList === itemOpen.nList
    ) {
      setItemOpen(null)
    } else setItemOpen(dataSelected)
  }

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
      {set.Exercise?.map((exercise, exIndex) => {
        const exData = exercise as ExercisesData & {
          Alternative: [] | ExercisesData
        }
        return (
          <Pressable
            key={exIndex + 1}
            onPress={() => {
              handleOnPress({ setIndex, exIndex, nList })
            }}
          >
            <ExerciseItem
              set={set}
              setIndex={setIndex}
              itemOpen={itemOpen}
              exercise={exData}
              exIndex={exIndex}
              nList={nList}
              training_uuid={training_uuid}
            />
          </Pressable>
        )
      })}
    </Box>
  )
}
