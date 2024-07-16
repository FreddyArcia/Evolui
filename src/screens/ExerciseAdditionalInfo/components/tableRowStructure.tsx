import { Box } from '@Evolui/design-system'

export const TableRowStructure = ({ columnsData }: { columnsData: Array<React.ReactNode> }) => {
  return (
    <Box flexDirection="row" style={{ paddingHorizontal: 16, width: '100%' }}>
      {columnsData.map((item, index) => {
        return (
          <Box
            key={index + 1}
            flex={1}
            flexDirection="row"
            justifyContent="center"
            alignItems="center"
            style={{ width: '100%' }}
          >
            {item}
          </Box>
        )
      })}
    </Box>
  )
}
