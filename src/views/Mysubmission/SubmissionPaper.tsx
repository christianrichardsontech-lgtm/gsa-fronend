import { AppIcon, IconName } from '@/components/core'
import { Submission } from '@/types/submission'
import { IconButton, Paper as MuiPaper, Stack, styled, Typography } from '@mui/material'

const Paper = styled(MuiPaper)({
  borderRadius: '16px',
  alignItems: 'center',
  display: 'flex',
  justifyContent: 'center',
  backgroundColor: 'transparent',
  boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)'
})

interface SubmissionPaperProps {
  blankTitle: string
  blankIcon: IconName
  result: Submission[]
}

export const SubmissionPaper = ({ blankTitle, blankIcon, result }: SubmissionPaperProps) => {
  return (
    <Stack direction='column' spacing={2} sx={{ width: '100%' }}>
      {result.length > 0 ? (
        result.map((submission, index) => (
          <Paper
            key={`index${index}`}
            sx={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              padding: 2,
              borderRadius: '16px'
            }}
          >
            <Stack>
              <Typography variant='body2'>{submission.items} Items</Typography>
              <Typography variant='caption' color='primary'>
                Date created: {submission.createAt}
              </Typography>
              <Typography variant='caption' color='primary'>
                Service level: {submission.serviceLevel}
              </Typography>
            </Stack>
            <IconButton color='secondary'>
              <AppIcon name={submission.completed ? 'eye' : 'bin'} size={16} />
            </IconButton>
          </Paper>
        ))
      ) : (
        <Paper
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 2
          }}
        >
          <AppIcon name={blankIcon} width={110} height={80} />
          <Typography variant='subtitle2' color='primary'>
            {blankTitle}
          </Typography>
        </Paper>
      )}
    </Stack>
  )
}
