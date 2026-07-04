import { Box, Grid2, Link, Stack, styled, Typography, useColorScheme, useTheme } from '@mui/material'

import { bottomFooterNav } from '@/constants/navigation'
import { useDeviceType } from '@/hooks/useDeviceType'
import { colors, colorSchemes } from '@/theme/themePrimitives'

const BottomFooterBox = styled(Box)(({ theme }) => ({
  padding: '16px 150px',
  [theme.breakpoints.down('lg')]: {
    padding: '16px 20px'
  },
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)'
}))

export default function BottomFooter({ backgroundColor }: { backgroundColor?: string }) {
  const { isDesktop } = useDeviceType()
  const { mode } = useColorScheme()
  const theme = useTheme()

  return (
    <BottomFooterBox>
      <Stack alignItems='center' justifyContent='space-between'  direction={isDesktop ? 'row' : 'column'} gap={2}>
        <Typography variant='body2' color='textDisabled' textAlign={isDesktop ? 'left' : 'center'}>
          © 2024 GSA, Inc. All rights reserved
        </Typography>

        <Grid2 component='ul' spacing={2} columns={isDesktop ? 12 : 9} container justifyContent='center'>
          {bottomFooterNav.map((item, index) => (
            <Grid2
              component='li'
              key={`index-${index}`}
              size={{ lg: 'auto', xs: 3 }}
              justifyContent='center'
              display='flex'
            >
              <Typography
                variant='body2'
                color='secondary'
                component={Link}
                href={item.link}
                sx={{ textDecoration: 'none' }}
              >
                {item.title}
              </Typography>
            </Grid2>
          ))}
        </Grid2>
      </Stack>
    </BottomFooterBox>
  )
}
