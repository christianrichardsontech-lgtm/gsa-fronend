import Box from '@mui/material/Box'
import Grid from '@mui/material/Grid2'
import Typography from '@mui/material/Typography'
import { toast } from 'react-toastify'

import { AppIcon, IconName, ICONS_MAP } from '@/components/core'
import { useCopyToClipboard } from '@/hooks'

const icons = Object.keys(ICONS_MAP).sort() as IconName[]

const IconsList = () => {
  const { copy } = useCopyToClipboard()

  const handleCopy = (name: string) => {
    copy(name).then(() => {
      toast.success('successfully')
    })
  }

  return (
    <Box p={2}>
      <Typography variant='h5' textAlign='center' my={2.5}>
        Icons List {icons.length}
      </Typography>
      <Grid container rowSpacing={1} columnSpacing={2}>
        {icons.map((item, index) => (
          <Grid size={2} key={`index-${index}`}>
            <Box sx={{ cursor: 'pointer' }} onClick={() => handleCopy(item.toString())}>
              <AppIcon name={item} size={40} />
              <Typography textAlign='center'>{item.toString()}</Typography>
            </Box>
          </Grid>
        ))}
      </Grid>
    </Box>
  )
}

export default IconsList
