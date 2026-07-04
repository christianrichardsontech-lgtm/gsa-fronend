import { useSubmission } from '@/context/submission.context'
import { useDeviceType } from '@/hooks'
import { colors } from '@/theme/themePrimitives'
import { Box, Stack, Typography, useColorScheme } from '@mui/material'
import { AddItem } from './addItem'
import Grading from './grading'

const component = [<Grading />, <AddItem />]

export const CreateSubmissionContent = () => {
  const { isDesktop } = useDeviceType()
  const { mode } = useColorScheme()
  const { step } = useSubmission()

  return (
    <Stack direction='row' gap={4}>
      <Stack gap={4}>

        <Box>{component[step]}</Box>
      </Stack>
      <Stack>
        {/* <Summary />
        <Shipping />
        <CheckoutSummary /> */}
      </Stack>
    </Stack>
  )
}
