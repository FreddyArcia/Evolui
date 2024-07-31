import { Box } from '@Evolui/design-system'

export const TableRowStructure = ({ columnsData }: { columnsData: Array<{node: React.ReactNode, flex?: number}> }) => {
  return (
    <Box flexDirection="row" style={{ width: '100%' }}>
      {columnsData.map((item, index) => {
        return (
          <Box
            key={index + 1}
            flex={item.flex ?? 1}
            flexDirection="row"
            justifyContent="center"
            alignItems="center"
            style={{ width: '100%' }}
          >
            {item.node}
          </Box>
        )
      })}
    </Box>
  )
}
