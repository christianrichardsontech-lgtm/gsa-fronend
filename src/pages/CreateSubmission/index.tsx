import { Container, Stack } from '@mui/material'

import { useSubmission } from '@/context/submission.context'
import { useDeviceType } from '@/hooks/useDeviceType'
import { CreateSubmissionHeader } from '@/views/CreateSubmission/CreateSubmissionHeader'
import { CreateSubmissionContent } from '@/views/CreateSubmission/CreateSubmissionContent'
import Grading from '@/views/CreateSubmission/grading'
import { AddItem } from '@/views/CreateSubmission/addItem'
import ServiceLevel from '@/views/CreateSubmission/service'

const component = [<Grading />, <AddItem />, <ServiceLevel />]

export default function CreateSubmission() {
  const { step } = useSubmission()
  const { isDesktop } = useDeviceType()

  return (
    <Stack  minHeight='82vh'>
      <Container>
        <CreateSubmissionHeader />
        <CreateSubmissionContent />
        {/* <Box padding={isDesktop ? '24px 200px' : '24px 20px'}>{component[step]}</Box> */}
      </Container>
    </Stack>
  )
}
