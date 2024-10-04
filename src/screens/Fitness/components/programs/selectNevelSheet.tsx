import { ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { ButtonAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Row, Spacer, Text, switchColor } from '@Evolui/design-system'
import { useEffect, useState } from 'react'

export const SelecteNivelSheet = ({
  onPress,
  nivels,
  program,
}: {
  onPress: (selectedNivel: number, selectedWeek: number) => void
  nivels: number[] | null
  program: ProgramPopulate | null
}) => {
  const { colorScheme } = useColorScheme()
  const [selectedNivel, setSelectedNivel] = useState<number>(0)
  const [selectedWeek, setSelectedWeek] = useState<number>(0)
  const [weeks, setWeeks] = useState<number[]>([])

  const handleSelectedWeek = (selectedNivel: number) => {
    if (selectedNivel === 1) {
      const level = program?.attributes.beginner_level
      level?.map((item) => {
        setWeeks([...weeks, item.Week.length])
      })
    }
    setSelectedWeek(0)
  }

  useEffect(() => {
    if (selectedNivel) {
      handleSelectedWeek(selectedNivel)
    }
  }, [selectedNivel])

  useEffect(() => {
    if (nivels) {
      setSelectedNivel(
        nivels.find((item, index) => {
          if (item > 0) return index
        }) ?? 0
      )
    }
  }, [nivels])

  return (
    <Box p={16} pt={8} style={{ gap: 20 }}>
      <Box style={{ gap: 4 }}>
        <Text.BodyBold>Nível de atividade</Text.BodyBold>
        <Row p={16} py={4} style={{ gap: 32 }} alignItems="center">
          <Column flex={1.3}>
            <Row style={{ gap: 32 }} justifyContent="space-between">
              {nivels?.map((item, index) => {
                if (item)
                  return (
                    <ButtonAtom
                      key={index + 1}
                      variant="icon"
                      style={{ padding: 4 }}
                      onPress={() => {
                        setSelectedNivel(index + 1)
                      }}
                    >
                      <Icon
                        name="checkbox-blank-circle-fill"
                        size={19}
                        color={
                          selectedNivel === index + 1
                            ? switchColor(colorScheme, 'body_primary_text')
                            : '#E3E2DF'
                        }
                      />
                    </ButtonAtom>
                  )
              })}
            </Row>
          </Column>
          <Column flex={1}>
            <Text.Body>Intermédio</Text.Body>
          </Column>
        </Row>
      </Box>
      <Box style={{ gap: 4 }}>
        <Text.BodyBold>Treinos por semana</Text.BodyBold>
        <Row p={8} px={16} style={{ gap: 32 }}>
          {weeks.map((item, index) => {
            return (
              <ButtonAtom
                onPress={() => setSelectedWeek(item)}
                key={index + 1}
                style={[
                  {
                    width: 28,
                    padding: 0,
                    height: 28,
                  },
                  selectedWeek === item && {
                    backgroundColor: '#F8F8F8',
                    borderColor: '#F8F8F8',
                  },
                ]}
              >
                {item}
              </ButtonAtom>
            )
          })}
        </Row>
      </Box>
      <Spacer y={1} />
      <ButtonAtom onPress={() => onPress(selectedNivel, selectedWeek)}>Ver programa</ButtonAtom>
      <Spacer y={1} />
    </Box>
  )
}
