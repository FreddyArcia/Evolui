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
import NewActiveProgram from '@Evolui/components/atoms/alert/newActiveProgram'
import { useState } from 'react'
import { CurrentActiveProgram } from '@Evolui/store/fitness/currentActiveProgram'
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
    isCurrentActiveProgram,
    newActiveProgramPopUp,
    handleNewActiveProgramPopUp,
    handleNewActiveProgram,
    currentActiveProgram,
  } = useProgramDetails(program_uuid)

  if (!program || !program.attributes || loading) {
    return (
      <StandardView
        topColor="body_secondary_bg"
        style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
      >
        <LandingHeader title={<Text textAlign="center"></Text>} />
        <Box style={{ height: height - 200 }} justifyContent="center" alignItems="center">
          <ActivityIndicator
            color={switchColor(colorScheme, 'brand_primary_color')}
            size={'large'}
          />
        </Box>
      </StandardView>
    )
  }

  return (
    <StandardView
      cta={
        !!!isCurrentActiveProgram && (
          <CtaView
            onCallBack={
              !!programSelected ? () => handleNewActiveProgramPopUp() : () => presentBottomSheet()
            }
            programSelected={!!programSelected}
          />
        )
      }
      topColor="body_secondary_bg"
      style={{ backgroundColor: switchColor(colorScheme, 'body_secondary_bg') }}
    >
      <LandingHeader title={<Text textAlign="center"></Text>} />
      <ProgramHero
        isCurrentActiveProgram={isCurrentActiveProgram!}
        data={program as ProgramPopulate}
        onCallBack={() => {}}
      />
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

      <RenderWeekList
        selectedData={selectedData}
        currentActiveProgram={currentActiveProgram}
        isCurrentActiveProgram= {isCurrentActiveProgram}
      />

      <Spacer y={80} />
      {bottomSheet}
      {newActiveProgramPopUp && (
        <NewActiveProgram
          isVisible={true}
          onClose={() => handleNewActiveProgram(false)}
          onConfirm={() => handleNewActiveProgram(true)}
        />
      )}
    </StandardView>
  )
}
