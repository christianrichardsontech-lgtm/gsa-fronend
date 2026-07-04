import { Components, Theme } from '@mui/material/styles'
import { colors } from '../themePrimitives'

export const surfaceCustomization: Components<Theme> = {
  MuiPaper: {
    styleOverrides: {
      root: ({ theme }) => ({
        transition: '0.3s',
        boxShadow: '10px 4px 32px 10px rgba(12, 12, 13, 0.06)',
        backgroundColor: 'white',
        borderRadius: '18px',
        border: '1px solid',
 
      })
    }
  },
  MuiStepButton: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: '4px 8px 4px 4px',
        borderRadius: '1000px',
        backgroundColor: 'transparent',
        margin: '0px',

        [theme.breakpoints.down('lg')]: {
          padding: '4px'
        }
      })
    }
  },
  MuiStepConnector: {
    styleOverrides: {
      root: ({ theme }) => ({
        width: '32px',
        height: '1px',
        '&.Mui-active .MuiStepConnector-line': {
          borderColor: colors.red,
          ...theme.applyStyles('dark', {
            borderColor: 'white'
          })
        }
      })
    }
  },
  MuiStepLabel: {
    styleOverrides: {
      root: {
        textTransform: 'capitalize'
      },
      iconContainer: ({ theme }) => ({
        '&.Mui-disabled .MuiSvgIcon-root': {
          color: '#f1f1f1'
        },
        '&.Mui-disabled .MuiSvgIcon-root .MuiStepIcon-text': {
          fill: '#797979 '
        },
        '&.Mui-active .MuiSvgIcon-root': {
          color: `#f1f1f1 !important`
        },
        '&.Mui-active .MuiSvgIcon-root .MuiStepIcon-text': {
          fill: '#1d1d1f !important'
        },
        '&.Mui-completed': {
          color: colors.red
        },

        [theme.breakpoints.down('lg')]: {
          padding: '0px'
        }
      }),
      label: ({ theme }) => ({
        lineHeight: '18px',
        fontWeight: 700,
        fontSize: '12px',
        color: '#797979',
        '&.Mui-active': {
          color: '#1d1d1f !important',
          ...theme.applyStyles('dark', {
            color: 'white'
          })
        },
        '&.Mui-completed': {
          color: colors.red,

          [theme.breakpoints.down('lg')]: {
            display: 'initial !important',
            padding: '0px 4px'
          }
        },
        [theme.breakpoints.down('lg')]: {
          display: 'none'
        }
      })
    }
  },
  MuiContainer: {
    styleOverrides: {
      root: {
        padding: '0px !important',
        maxWidth: '1440px !important'
      }
    }
  }
}
