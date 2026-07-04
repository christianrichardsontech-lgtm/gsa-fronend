import { Box, Paper, Stack, Typography } from '@mui/material'
import { AppIcon, IconName } from '../core'
import { colors } from '@/theme/themePrimitives'
import CustomizeCheckbox from '../core/CheckBox'

export default function SelectPanel({
  header,
  detail,
  selected = true,
  icon,
  onSelect
}: {
  header: string
  detail: string
  selected?: boolean
  icon: string
  onSelect?: () => void
}) {
  return (
    <Paper
      elevation={0}
      sx={theme => ({
        padding: '16px',
        backgroundColor: selected ? colors.redBack: '',
        border: '1px solid ',
        borderColor: selected ? colors.red : colors.greyBorder,
        borderRadius:'16px',
        ':hover': {
          cursor: 'pointer'
        },
      })}
    >
      <Stack direction='row' justifyContent='space-between' alignItems='center' onClick={onSelect}>
        <Stack gap={2} direction='row'>
          <AppIcon name={icon as IconName} size={20} colors={selected ? colors.red : ''} />
          <Stack gap='2px'>
            <Typography variant='subtitle2' textTransform='capitalize' color={selected ? 'info' : ''}  fontWeight={600}>
              {header}
            </Typography>
            <Typography variant='caption' color={selected ? 'info' : 'textDisabled'}>{detail}</Typography>
          </Stack>
        </Stack>

        <CustomizeCheckbox
          checked={selected}
          onClick={onSelect}
          icon={<Box bgcolor='transparent' borderRadius='1000px' width='12px' height='12px' />}
        />
      </Stack>
    </Paper>
  )
}
