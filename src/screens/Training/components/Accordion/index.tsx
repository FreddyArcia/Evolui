import { WarmUpsType } from '@Evolui/api/training/type'
import { Box } from '@Evolui/design-system'
import { useState } from 'react'
import { ItemAccordion } from './ItemAccordion'

export const Accordion = (data: WarmUpsType[]) => {
  const [accorfionState, setAccorfionState] = useState(0)

  return (
    <Box>
      <ItemAccordion id={1} setAccorfionState={setAccorfionState} accorfionState={accorfionState} />
      <ItemAccordion id={2} setAccorfionState={setAccorfionState} accorfionState={accorfionState} />
      <ItemAccordion id={3} setAccorfionState={setAccorfionState} accorfionState={accorfionState} />
    </Box>
  )
}
