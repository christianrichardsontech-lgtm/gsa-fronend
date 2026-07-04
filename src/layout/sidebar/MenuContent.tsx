import { navigations } from '@/constants/navigation'
import { Box, ListItem, ListItemButton, ListItemText, Stack } from '@mui/material'
import { NavLink } from 'react-router-dom'

interface Navigation {
  title: string
  link: string
}

function NavigationItem({ item, toggleDrawer }: { item: Navigation; toggleDrawer?: (newOpen: boolean) => void }) {
  const handleClick = () => {
    if (toggleDrawer) {
      toggleDrawer(false)
    }
  }

  return (
    <Box component='nav'>
      <ListItem disablePadding sx={{ display: 'block' }}>
        <ListItemButton onClick={handleClick} component={NavLink} to={item.link}>
          <ListItemText>{item.title}</ListItemText>
        </ListItemButton>
      </ListItem>
    </Box>
  )
}

export const MenuContent = ({ toggleDrawer }: { toggleDrawer?: (newOpen: boolean) => void }) => {
  return (
    <Stack component='nav' aria-label='Main navigation' justifyContent='space-between' height='80vh'>
      <Stack>
        {navigations.map((nav, index) => (
          <NavigationItem key={`index${index}`} item={nav} toggleDrawer={toggleDrawer} />
        ))}
      </Stack>
    </Stack>
  )
}
