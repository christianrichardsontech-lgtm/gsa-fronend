import { alpha, buttonBaseClasses, typographyClasses } from '@mui/material'
import { Components, Theme } from '@mui/material/styles'
import { colors } from '../themePrimitives'

export const inputsCustomizations: Components<Theme> = {
  MuiButtonBase: {
    styleOverrides: {
      root: {
        textTransform: 'none',
        boxSizing: 'border-box',
        transition: 'all 100ms ease-in'
      }
    }
  },
  MuiTypography: {
    styleOverrides: {
      root: {
        variants: [
          {
            props: {
              color: 'primary'
            },
            style: {
              color: colors.greyText
            }
          },
          {
            props: {
              color: 'secondary'
            },
            style: {
              color: colors.greyNav
            }
          },
          {
            props: {
              color: 'info'
            },
            style: {
              color: colors.red
            }
          },
          {
            props: {
              variant: 'overline'
            },
            style: {
              textDecorationLine: 'underline',
              textDecorationStyle: 'solid',
              textDecorationSkipInk: 'none',
              textUnderlineOffset: 'auto',
              textUnderlinePosition: 'from-font',
              textTransform: 'none'
            }
          }
        ]
      }
    }
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        background: colors.greyButton,
        border: `1px solid ${colors.grey}`,
        boxShadow: 'none !important',
        color: colors.greyDark,
        borderRadius: '8px',
        fontSize: '14px',
        variants: [
          {
            props: {
              color: 'inherit'
            },
            style: {
              backgroundColor: 'transparent !important',
              border: 'none'
            }
          },
          {
            props: {
              color: 'primary'
            },
            style: {
              backgroundColor: `${colors.red} !important`,
              border: `1px solid ${colors.redLight}`,
              color: colors.white,
              '&:hover': {
                transition: 'all 1s',
              }
            }
          },
          {
            props: {
              color: 'secondary'
            },
            style: {
              backgroundColor: colors.greyIcon,
              border: `1px solid ${colors.grey}`
            }
          },
          {
            props: {
              size: 'small'
            },
            style: {
              width: '2.25rem',
              height: '2.25rem',
              padding: '0.25rem'
            }
          },
          {
            props: {
              size: 'medium'
            },
            style: {
              width: '2.5rem',
              height: '2.5rem'
            }
          }
        ]
      }
    }
  },
  MuiButton: {
    styleOverrides: {
      root: {
        borderRadius: '8px',
        textTransform: 'none',
        variants: [
          {
            props: {
              size: 'small'
            },
            style: {
              height: '2.25rem',
              padding: '8px 12px'
            }
          },
          {
            props: {
              size: 'medium'
            },
            style: {
              height: '40px',
              padding: '10px 16px'
            }
          },
          {
            props: {
              color: 'primary',
              variant: 'contained'
            },
            style: {
              background: colors.red,
              color: 'white',
              padding: '8px 16px',
              fontSize: '14px'
            }
          },
          {
            props: {
              color: 'inherit',
              variant: 'contained'
            },
            style: {
              background: colors['blueLight'],
              color: 'white',
              padding: '8px 12px',
              fontSize: '14px',
              fontWeight: 500
            }
          },
          {
            props: {
              color: 'secondary',
              variant: 'contained'
            },
            style: {
              background: colors.greyButton,
              border: `1px solid ${colors.grey}`,
              boxShadow: 'none !important',
              color: colors.greyDark,
              fontSize: '14px'
            }
          },
          {
            props: {
              color: 'primary',
              variant: 'text'
            },
            style: {
              backgroundColor: 'white',
              height: '36px',
              color: colors.passwordText,
              padding: '8px 12px',
              fontSize: '14px',
              border: '1px solid',
              borderColor: colors.passwordText,
              borderRadius: '8px'
            }
          },
          {
            props: {
              color: 'primary',
              variant: 'outlined'
            },
            style: {
              height: '36px',
              color: 'black',
              padding: '8px 16px',
              fontSize: '14px'
            }
          }
        ]
      }
    }
  },
  MuiList: {
    styleOverrides: {
      root: {
        padding: '8px',
        display: 'flex',
        flexDirection: 'column',
        gap: 0
      }
    }
  },
  MuiListItem: {
    styleOverrides: {
      root: {
        [`& svg`]: {
          width: '20px',
          height: '20px',
          color: colors.greyText
        },
        [`& .${typographyClasses.root}`]: {
          fontWeight: 500,
          color: colors.greyText
        },
        [`& .${buttonBaseClasses.root}`]: {
          display: 'flex',
          gap: 8,
          padding: '7px 12px',
          borderRadius: '8px',
          '&.active': {
            transition: 'all .3s ease',
            backgroundColor: alpha(colors.bluemenu, 1),
            [`& .${typographyClasses.root}`]: {
              color: colors.dark,
              fontWeight: 600
            },
            [`& svg`]: {
              color: colors.blueLight
            }
          },
          '&:hover': {
            transition: 'all 1s',
            backgroundColor: alpha(colors.blueLight, 0.08),
            [`& .${typographyClasses.root}`]: {
              color: colors.dark
            },
            [`& svg`]: {
              color: colors.blueLight
            }
          }
        }
      }
    }
  },
  MuiListItemText: {
    styleOverrides: {
      primary: ({ theme }) => ({
        fontSize: theme.typography.body2.fontSize,
        fontWeight: 500,
        lineHeight: theme.typography.body2.lineHeight
      }),
      secondary: ({ theme }) => ({
        fontSize: theme.typography.caption.fontSize,
        lineHeight: theme.typography.caption.lineHeight
      })
    }
  },
  MuiListSubheader: {
    styleOverrides: {
      root: ({ theme }) => ({
        backgroundColor: 'transparent',
        padding: '4px 8px',
        fontSize: theme.typography.caption.fontSize,
        fontWeight: 500,
        lineHeight: theme.typography.caption.lineHeight
      })
    }
  },
  MuiListItemIcon: {
    styleOverrides: {
      root: {
        minWidth: 0
      }
    }
  },
  MuiCard: {
    styleOverrides: {
      root: ({ theme }) => ({
        padding: 16,
        gap: 16,
        transition: 'all 100ms ease',
        backgroundColor: colors.white,
        borderRadius: theme.shape.borderRadius,
        border: `1px solid ${colors.grey}`,
        boxShadow: 'none'
      })
    }
  },
  MuiDialog: {
    styleOverrides: {
      root: {
        '& .MuiDialog-paper': {
          border: `1px solid ${colors.grey}`,
          background: colors.white
        }
      }
    }
  },
  MuiOutlinedInput: {
    styleOverrides: {
      input: {
        padding: '0.5rem 1rem'
      },
      root: {
        borderRadius: '1rem',
        backgroundColor: colors.white,
        border: `1px solid ${colors.grey}`,
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: colors.grey
        }
      }
    }
  },
  MuiFormLabel: {
    styleOverrides: {
      root: {
        top: '-0.5rem !important'
      }
    }
  },
    MuiInputBase: {
    styleOverrides: {
      root: {
        height: 'fit-content',
        width: '100%',
        padding: '8px 16px',
        border: '1px solid #D3D3D3',
        borderRadius: '8px',
        backgroundColor: '#fafafa',
        color: '#797979',
        gap: '12px',
        lineHeight: 'normal',
        variants: [
          {
            props: {
              size: 'medium'
            },
            style: {
              backgroundColor: '#fff',
              padding: '12px'
            }
          },
          {
            props: {
              size: 'small'
            },
            style: {
              backgroundColor: '#fff',
              padding: '8px'
            }
          }
        ]
      },
      input: {
        padding: '0px'
      }
    }
  },
}
