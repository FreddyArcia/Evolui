import { useEffect } from 'react'
import { ProgramSlider } from './programSlider'
import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'

export const ProgramsList = ({ data }: { data: Array<ProgramPopulate> }) => {

  return <ProgramSlider data={data} />
}
