import { colors } from '@/theme/themePrimitives'
import { Stack, styled, Typography } from '@mui/material'
import { FC, memo } from 'react'
import { AppIcon, IconName } from '../core'
import { OrderCardProps } from '@/types'

const StyledCard = styled(Stack)({
  width: 'calc((100% - 48px) / 3)',
  padding: '16px',
  gap: '16px',
  border: '1px solid',
  borderColor: colors.greyborder,
  borderRadius: '12px',
  alignItems: 'center'
})
const OrderCard: FC<OrderCardProps> = ({ title, status, healthy, percent, avartar }) => {
  return (
    <StyledCard direction='row' sx={{ justifyContent: 'space-between', minWidth: '227px', backgroundColor: 'white', width:'100%' }}>
      <Stack sx={{ gap: '8px' }}>
        <Typography variant='body2' sx={{ color: colors.greyText }}>
          {title}
        </Typography>
        <Typography variant='h5' sx={{ color: colors.greyDarkText }}>
          {status}
        </Typography>
        <Stack direction='row' visibility={healthy ? 'visible' : 'hidden'} sx={{ gap: '6px' }}>
          <Stack
            direction='row'
            sx={{
              paddingX: '6px',
              backgroundColor: colors.greenLight,
              borderRadius: '10px',
              alignItems: 'center',
              gap: '4px'
            }}
          >
            <AppIcon name='state' colors='greenState' size={12}></AppIcon>
            <Typography variant='caption' sx={{ color: colors.greenState }}>
              {percent}%
            </Typography>
          </Stack>
          <Typography variant='caption' sx={{ color: colors.greenState }}>
            Healthy
          </Typography>
        </Stack>
      </Stack>

      <Stack
        sx={{
          width: '40px',
          height: '40px',
          border: '1px solid',
          borderRadius: '100%',
          borderColor: colors.greyborder,
          backgroundColor: colors.greyIcon,
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        <AppIcon name={avartar as IconName} width={20} height={20} />
      </Stack>
    </StyledCard>
  )
}

export default memo(OrderCard)
