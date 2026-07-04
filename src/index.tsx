import { StyledEngineProvider } from '@mui/material/styles'
import * as ReactDOM from 'react-dom/client'
import App from './App'
import './index.css'

ReactDOM.createRoot(document.querySelector('#root')!).render(
  <StyledEngineProvider injectFirst>
    <App />
  </StyledEngineProvider>
)
