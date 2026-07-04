import { AppIcon } from '@/components/core'
import { navigations, ROUTES } from '@/constants/navigation'
import { useDeviceType } from '@/hooks'
import { Box, Button, Container, IconButton, Link, Stack, Typography } from '@mui/material'
import { useState } from 'react'
import { SideMenuMobile } from '../sidebar'
import { colors } from '@/theme/themePrimitives'

export default function Header() {
  const { isDesktop } = useDeviceType()
  const [open, setOpen] = useState<boolean>(false)

  const toggleDrawer = (newOpen: boolean) => {
    setOpen(newOpen)
  }

  return (
    <Stack sx={{py:2, borderBottom: '1px solid', borderColor: colors.greyDivider}}>
      <Container>
        <Stack direction='row' justifyContent='space-between' alignItems='center'>
          <Stack direction='row' alignItems='center'>
            <Stack direction='row' component={Link} href={ROUTES.MYSUBMISSION}>
              <Box component='img' src='./logo.svg' alt='logo' width={71} height={20} />
            </Stack>
            {isDesktop && (
              <Stack component='ul' direction='row' gap={4} sx={{marginBlock: 0}}>
                {navigations.map((nav, index) => (
                  <Stack component='li' key={`index${index}`}>
                    <Typography
                      variant='body2'
                      color='secondary'
                      component={Link}
                      href={nav.link}
                      textTransform='capitalize'
                      sx={{ textDecoration: 'none' }}
                    >
                      {nav.title}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            )}
          </Stack>
          <Stack direction='row' alignItems='center' gap={1}>
            <Button
              size='medium'
              color='secondary'
              variant='contained'
              sx={{ textTransform: 'capitalize' }}
              startIcon={<AppIcon name='upload' size={16} />}
            >
              submit
            </Button>
            <IconButton>
              <AppIcon name='profile' size={40} />
            </IconButton>
            {!isDesktop && (
              <IconButton onClick={() => toggleDrawer(true)}>
                <AppIcon name='menu' size={16} />
              </IconButton>
            )}
          </Stack>
        </Stack>
      </Container>
      <SideMenuMobile open={open} toggleDrawer={toggleDrawer} />
    </Stack>
  )
}
