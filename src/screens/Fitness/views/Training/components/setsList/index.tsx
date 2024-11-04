import { SetData } from '@Evolui/api/strapi/training-isolateds/type'
import { useColorScheme } from '@Evolui/contexts'
import { Box } from '@Evolui/design-system'

import { ItemOpen, SetItem } from './setItem'
import { Dispatch, SetStateAction, useState } from 'react'

export const SetsList = ({
  sets,
  nList,
  itemOpen,
  setItemOpen,
  training_uuid,
}: {
  sets: Array<Partial<SetData>>
  nList: number
  itemOpen: ItemOpen | null
  setItemOpen: Dispatch<SetStateAction<ItemOpen | null>>
  training_uuid: string
}) => {
  const { colorScheme } = useColorScheme()

  if (!sets) {
    return
  }

  return (
    <Box style={{ width: '100%', gap: 16 }}>
      {sets.map((set: Partial<SetData>, setIndex) => {
        return (
          <Box key={setIndex + 1}>
            <SetItem
              set={set}
              setIndex={setIndex}
              nList={nList}
              itemOpen={itemOpen}
              setItemOpen={setItemOpen}
              training_uuid={training_uuid}
            />
          </Box>
        )
      })}
    </Box>
  )
}
