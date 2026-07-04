import { AppIcon } from '@/components/core'
import { addedItem } from '@/constants/submission'
import { useSubmission } from '@/context/submission.context'
import { colors } from '@/theme/themePrimitives'
import { Button, Grid2, InputBase, Paper, Stack, styled, Typography } from '@mui/material'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import ItemContent from './ItemContent'
import SubmissionComponent from '../SubmissionComponent.tsx'
import SummaryTip from '../summary'

const StyledPaper = styled(Paper)(({ theme }) => ({
  padding: '4px 12px',
  backgroundColor: '#f3f3f3 !important',
  borderColor: colors.greyDivider,
  boxShadow: 'none',
  transition: '0.3s',
  borderRadius: '18px',
  border: '1px solid'
}))

export const AddItem = () => {
  const { gradingDetails, handleNextStep, handlePreviousStep } = useSubmission()

  const renderTable = useMemo(
    () => (
      <Stack gap={1}>
        <StyledPaper>
          <Grid2 container>
            <Grid2 size={6}>
              <Typography variant='body2' color='textDisabled'>
                Items
              </Typography>
            </Grid2>
            <Grid2 size={3}>
              <Typography variant='body2' color='textDisabled'>
                Card Service
              </Typography>
            </Grid2>
            <Grid2 size={3}>
              <Typography variant='body2' color='textDisabled'>
                Decl.Value
              </Typography>
            </Grid2>
          </Grid2>
        </StyledPaper>

        <Stack component='ul' gap={1}>
          {addedItem.map((item, index) => (
            <Stack component='li' gap={1}>
              <ItemContent img={item.img} title={item.title} key={`index-${index}`} />
            </Stack>
          ))}
        </Stack>
      </Stack>
    ),
    [gradingDetails.itemType]
  )

    const renderContent = useMemo(
    () => (
      <Stack gap='12px'>
        <SummaryTip title='Item Type' value={gradingDetails.itemType} />
        <SummaryTip title='Card amount' value={gradingDetails.cardAmount} />
        <SummaryTip title='Total decl.value' value={`$${gradingDetails.declValue.toFixed(2)}`} />
      </Stack>
    ),
    []
  )

  return (
    <SubmissionComponent
      header='add you items'
      description='Add items you want to submit to GSA for grading'
      summary={renderContent}
    >
      <Stack gap={1}>
        <InputBase placeholder='Search for cards' size='medium' startAdornment={<AppIcon name='search' size={20} />} />
        <Typography variant='body2' color='textDisabled'>
          Start with the player name and card number. Then add any inserts and/or parallels, if applicable. It doesn't
          matter if your card doesn't show up in the search results. Simply enter the year, manufacturer, card number,
          player name, insert and/or parallel to your ability. Then select the "Click Here To Add Your Card" link below.
          Please note, during processing, SGC will correct any inaccuracies so that all cards are labeled correctly.
        </Typography>
        <Typography variant='overline' color='secondary' component={Link} to='/' textTransform='capitalize'>
          Show Pricing Table
        </Typography>
      </Stack>

      {renderTable}
      <Stack direction='row' justifyContent='space-between'>
        <Button color='secondary' variant='contained' size='medium' onClick={handlePreviousStep}>
          Back
        </Button>
        <Button color='primary' variant='contained' size='medium' onClick={handleNextStep}>
          Continue
        </Button>
      </Stack>
    </SubmissionComponent>
  )
}
