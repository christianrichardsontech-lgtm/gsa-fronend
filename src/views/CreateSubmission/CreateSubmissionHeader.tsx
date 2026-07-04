import { submissionStep } from '@/constants/submission'
import { useSubmission } from '@/context/submission.context'
import { useDeviceType } from '@/hooks'
import { colors } from '@/theme/themePrimitives'
import { Box, Button, Container, Stack, Step, StepButton, Stepper, Typography, useColorScheme } from '@mui/material'

export const CreateSubmissionHeader = () => {
  const { isDesktop } = useDeviceType()
  const { mode } = useColorScheme()
  const { step } = useSubmission()

  return (
    <Box
      width='100%'
      padding='20px'
      zIndex={1000}
      sx={theme => ({
        borderBottom: '1px solid',
        borderColor: colors.greyDivider,
        backgroundColor: mode === 'dark' ? colors.greyDark : '#fff'
      })}
    >
      <Container>
        <Stack justifyContent='space-between' direction='row'>
          <Stepper activeStep={step}>
            {submissionStep.map((item, index) => (
              <Step key={`index${index}`} completed={index < step}>
                <StepButton
                  icon={
                    <Box
                      width='18px'
                      height='18px'
                      borderRadius='1000px'
                      sx={theme => ({
                        display:'flex',
                        backgroundColor: index < step ? colors.red : colors.greyButton,
                        fontSize: '12px',
                        color: index < step ? 'white' : index === step ? '' : colors.greyText,
                        fontWeight: 700,
                        alignItems:'center',
                        justifyContent:'center'
                      })}
                    >
                      {index + 1}
                    </Box>
                  }
                >
                  {item.title}
                </StepButton>
              </Step>
            ))}
          </Stepper>

          {isDesktop && (
            <Stack direction='row' gap={2} alignItems='center'>
              <Typography variant='subtitle2' color='secondary'>
                Auto-saved
              </Typography>
              <Button size='medium' color='secondary' variant='contained' sx={{ textTransform: 'capitalize' }}>
                Save & Exit
              </Button>
            </Stack>
          )}
        </Stack>
      </Container>
    </Box>
  )
}
