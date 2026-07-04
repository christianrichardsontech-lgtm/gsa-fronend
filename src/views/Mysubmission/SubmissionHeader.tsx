import { AppIcon } from '@/components/core'
import { useDeviceType } from '@/hooks'
import { colors } from '@/theme/themePrimitives'
import { Button, IconButton, Stack, Typography } from '@mui/material'
import { Link } from 'react-router-dom'

export const SubmissionHeader = () => {
  const { isMobile } = useDeviceType()
  return (
    <Stack direction='row' justifyContent='space-between' alignItems='center'>
      <Typography variant='h3' color='secondary' sx={{ color: colors.black }}>
        My Submission
      </Typography>
      <Link to='/create-submission' style={{ textDecoration: 'none' }}>
      {!isMobile ? (
        <Button color='primary' variant='contained' size='medium' startIcon={<AppIcon name='plus' size={16} />}>
          Create New Submission
        </Button>
      ) : (
        <IconButton color='primary' size='medium'><AppIcon name='plus' size={16} /></IconButton>
      )}
      </Link>
    </Stack>
  )
}
