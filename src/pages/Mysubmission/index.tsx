import { SubmissionContent } from '@/views/Mysubmission/SubmissionContent'
import { SubmissionHeader } from '@/views/Mysubmission/SubmissionHeader'
import { Container, Stack } from '@mui/material'

type Props = {}

export const Mysubmission = ({}: Props) => {
  return (
    <Stack py={7}  gap={2} minHeight='77vh'>
      <Container sx={{display: 'flex', flexDirection: 'column', gap: 4}}>
        <SubmissionHeader />
        <SubmissionContent />
      </Container>
    </Stack>
  )
}
