import { ProgramLevel, ProgramPopulate } from '@Evolui/api/strapi/programs/type'
import { ButtonAtom } from '@Evolui/components/atoms'
import { useColorScheme } from '@Evolui/contexts'
import { Box, Column, Icon, Row, Spacer, Text, switchColor } from '@Evolui/design-system'
import { useEffect, useState } from 'react'
import { formaingTrainingXWeeks } from '../../libs/formaingTrainingXWeeks'
import { ProgramSelected } from '../../hooks/useProgramDetails'
import { getTrainingDaysRangeFromLevel } from '../../libs/getTrainingDaysRangeFromLevel'

export const SelecteNivelSheet = ({
  onPress,
  nivels,
  program,
}: {
  onPress: (data: ProgramSelected) => void
  nivels: number[] | null
  program: ProgramPopulate | null
}) => {
  const { colorScheme } = useColorScheme()

  const [selectedNivel, setSelectedNivel] = useState<number>(0)
  const [selectedWeek, setSelectedWeek] = useState<number>(0)

  const [weeks, setWeeks] = useState<number[] | null>(null)
  const [rendererWeek, setRendererWeek] = useState<string[] | null>(null)

  const handleSelectedWeek = async (selectedNivel: number) => {
    setWeeks(null)
    setRendererWeek(null)

    let level

    if (selectedNivel === 1) {
      level = program?.attributes.beginner_level
    } else if (selectedNivel === 2) {
      level = program?.attributes.middle_level
    } else {
      level = program?.attributes.advanced_level
    }

    await level?.map((item: ProgramLevel) => {
      setRendererWeek((prev) => {
        if (!prev) return [getTrainingDaysRangeFromLevel(item) as string]
        return [...prev, getTrainingDaysRangeFromLevel(item) as string]
      })
      setWeeks((prev) => {
        if (!prev) return [formaingTrainingXWeeks(item.training_x_weeks)]
        return [...prev, formaingTrainingXWeeks(item.training_x_weeks)]
      })
    })

    setSelectedWeek(formaingTrainingXWeeks(level![0].training_x_weeks))
  }
  function checkZeros(arr: number[]): boolean {
    const zeroCount = arr.filter((num) => num === 0).length
    return zeroCount !== 2
  }
  useEffect(() => {
    console.log('[selectedNivel]', selectedNivel)
    if (selectedNivel) {
      handleSelectedWeek(selectedNivel)
    }
  }, [selectedNivel])

  useEffect(() => {
    if (nivels) {
      setSelectedNivel(
        nivels.find((item, index) => {
          console.log('[nivel item]', item)
          if (item > 0) return item
        }) ?? 0
      )
    }
  }, [nivels])

  return (
    <Box p={16} pt={8} style={{ gap: 20 }}>
      <Box style={{ gap: 4 }}>
        <Text.BodyBold>Nível de atividade</Text.BodyBold>
        <Row p={16} py={4} style={{ gap: 32 }} alignItems="center">
          {checkZeros(nivels!) && (
            <Column flex={1.3}>
              <Row style={{ gap: 32 }}>
                {nivels?.sort()?.map((item, index) => {
                  if (item > 0)
                    return (
                      <ButtonAtom
                        key={index + 1}
                        variant="icon"
                        style={{ padding: 4 }}
                        onPress={() => {
                          setSelectedNivel(item)
                        }}
                      >
                        <Icon
                          name="checkbox-blank-circle-fill"
                          size={19}
                          color={
                            selectedNivel >= item
                              ? switchColor(colorScheme, 'brand_primary_color')
                              : '#E3E2DF'
                          }
                        />
                      </ButtonAtom>
                    )
                })}
              </Row>
            </Column>
          )}
          <Column flex={1}>
            <Text.Body>
              {selectedNivel === 1
                ? 'Iniciante'
                : selectedNivel === 2
                  ? 'Intermédio'
                  : selectedNivel === 3
                    ? 'Avançado'
                    : ''}
            </Text.Body>
          </Column>
        </Row>
      </Box>
      <Box style={{ gap: 4 }}>
        <Text.BodyBold>Treinos por semana</Text.BodyBold>
        <Row p={8} px={16} style={{ gap: 32 }}>
          {weeks?.map((item, index) => {
            return (
              <ButtonAtom
                onPress={() => {
                  setSelectedWeek(item)
                }}
                variant="secondary"
                key={index + 1}
                style={[
                  {
                    padding: 0,
                    paddingHorizontal: 8,
                    height: 28,
                    minWidth: 28,
                    backgroundColor: '#F8F8F8',
                    borderColor: '#F8F8F8',
                    borderRadius: 14
                  },
                  selectedWeek === item && {
                    backgroundColor: switchColor(colorScheme, 'brand_primary_color'),
                    borderColor: switchColor(colorScheme, 'brand_primary_color'),
                  },
                ]}
                styleText={[
                  selectedWeek === item && {
                    color: switchColor(colorScheme, 'btn_primary_text'),
                  },
                ]}
              >
                {rendererWeek ? rendererWeek[index].toString() : item.toString()}
              </ButtonAtom>
            )
          })}
        </Row>
      </Box>
      <Spacer y={1} />
      <ButtonAtom onPress={() => onPress({ selectedNivel, selectedWeek })}>Continuar</ButtonAtom>
      <Spacer y={1} />
    </Box>
  )
}
