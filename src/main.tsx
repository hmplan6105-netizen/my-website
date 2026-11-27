import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { ContentProvider } from './context/ContentContext'
import { LocaleProvider } from './context/LocaleContext'
import './index.css'

const container = document.getElementById('root')

if (!container) {
  throw new Error('未找到 #root 挂载节点')
}

createRoot(container).render(
  <StrictMode>
    <BrowserRouter>
      <LocaleProvider>
        <ContentProvider>
          <App />
        </ContentProvider>
      </LocaleProvider>
    </BrowserRouter>
  </StrictMode>,
)
