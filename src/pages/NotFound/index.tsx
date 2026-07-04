import { FC } from 'react'
import { useNavigate } from 'react-router-dom'

import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'

import { ROUTES } from '@/constants/navigation'
import { Home as HomeIcon } from '@mui/icons-material'

const NotFound: FC = () => {
  const navigate = useNavigate()

  return (
    <Container maxWidth='md'>
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 62px)',
          textAlign: 'center',
          padding: 3
        }}
      >
        <Typography
          variant='h1'
          sx={{
            fontSize: { xs: '4rem', sm: '6rem' },
            fontWeight: 'bold',
            color: 'primary.main',
            mb: 2
          }}
        >
          404
        </Typography>
        <Typography
          variant='h4'
          sx={{
            mb: 3,
            fontWeight: 'medium'
          }}
        >
          Oops! Page not found
        </Typography>
        <Typography
          variant='body1'
          sx={{
            mb: 4,
            maxWidth: '600px'
          }}
        >
          The page you're looking for doesn't exist or has been moved. Please check the URL or navigate back to the
          homepage.
        </Typography>
        <Button
          variant='contained'
          aria-label='Home'
          startIcon={<HomeIcon />}
          onClick={() => navigate(ROUTES.MYSUBMISSION)}
        >
          Go to Homepage
        </Button>
      </Box>
    </Container>
  )
}

export default NotFound
