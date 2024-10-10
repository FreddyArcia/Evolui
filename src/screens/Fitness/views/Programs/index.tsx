import { LandingHeader } from '@Evolui/components'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Spacer, switchColor, Text } from '@Evolui/design-system'
import { StandardView } from '@Evolui/design-system/components/StandardView'
import { ActivityIndicator } from 'react-native'
import { ProgramHero } from '../../components/programs/programHero'
import { ProgramLevel, ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { Headline } from '../../components/programs/headline'
import { useProgramDetails } from '../../hooks/useProgramDetails'
import { InfoBox } from '../../components/programs/infoBox'
import { CtaView } from '../../components/programs/ctaView'
import { AboutProgram } from '../../components/programs/aboutProgram'
import { RenderWeekList } from '../../components/programs/renderWeekList'
import { useNavigateTo } from '@Evolui/hooks/useNavigateTo'
interface ProgramDetailsProps {
  program_uuid: string
}

export const ProgramDetailsView = ({ program_uuid }: ProgramDetailsProps) => {
  const { colorScheme } = useColorScheme()
  const {
    nivels,
    program,
    loading,
    height,
    presentBottomSheet,
    bottomSheet,
    programSelected,
    selectedData,
  } = useProgramDetails(program_uuid)

  const { goToFitnessViews } = useNavigateTo()

  if (loading) {
    return (
      <StandardView
        topColor="body_secondary_bg"
        style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
      >
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      </StandardView>
    )
  }

  if (!program || !program.attributes) {
    return (
      <StandardView
        topColor="body_secondary_bg"
        style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
      >
        <LandingHeader title={<Text textAlign="center"></Text>} />
        <Box style={{ height: height - 180 }} justifyContent="center" alignItems="center">
          <ActivityIndicator size={'large'} />
        </Box>
      </StandardView>
    )
  }

  return (
    <StandardView
      cta={<CtaView onCallBack={!!programSelected ? ()=> goToFitnessViews({ subView: 'programs', nestedView: 'fitness-calendar' }) : presentBottomSheet} programSelected={!!programSelected} />}
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center"></Text>} />
      <ProgramHero data={program as ProgramPopulate} onCallBack={() => {}} />
      <Headline {...(program as ProgramPopulate)} />
      <InfoBox
        data={program as ProgramPopulate}
        programSelected={programSelected}
        selectedData={selectedData}
        nivels={nivels!}
      />

      <AboutProgram
        description={program.attributes.Description}
        programSelected={!programSelected}
      />

      <RenderWeekList {...(selectedData as ProgramLevel)} />

      <Spacer y={80} />
      {bottomSheet}
    </StandardView>
  )
}
