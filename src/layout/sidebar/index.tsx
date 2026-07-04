import { AppIcon } from '@/components/core'
import { ROUTES } from '@/constants/navigation'
import { colors } from '@/theme/themePrimitives'
import { Box, Drawer, IconButton, Link, Stack } from '@mui/material'
import { MenuContent } from './MenuContent'

interface SideMenuMobileProps {
  open: boolean | undefined
  toggleDrawer: (newopen: boolean) => void
}

export const SideMenuMobile = ({ open, toggleDrawer }: SideMenuMobileProps) => {
  return (
    <Drawer
      anchor='top'
      open={open}
      onClose={() => toggleDrawer(false)}
      sx={{
        zIndex: theme => theme.zIndex.drawer + 1
      }}
    >
      <Stack
        direction='row'
        gap={0.5}
        sx={{
          py: 1.5,
          px: 1,
          alignItems: 'center'
        }}
      >
        <Stack
          direction='row'
          justifyContent='space-between'
          alignItems='center'
          sx={{
            width: '100%',
            mt: '4px',
            py: 1.5,
            px: 1,
            alignItems: 'center',
            textDecoration: 'none',
            color: colors.dark
          }}
        >
          <Box component='img' src='./logo.svg' alt='logo' />
          <IconButton color='secondary' aria-label='close' size='small' onClick={() => toggleDrawer(false)}>
            <AppIcon name='close' colors='blueKlaxosaur' size={12} />
          </IconButton>
        </Stack>
      </Stack>

      <Stack sx={{ flexGrow: 1, alignItems: { lg: 'left', sm: 'center' } }}>
        <MenuContent toggleDrawer={toggleDrawer} />
      </Stack>
    </Drawer>
  )
}
