import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { ConfigProvider, App as AntdApp } from 'antd'
import { TodoProvider } from './context/TodoContext.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#2F80ED',
            borderRadius: 12,
            fontFamily: 'Montserrat, Inter, sans-serif',
          },
        }}
      >
        <AntdApp>
          <TodoProvider>
            <App />
          </TodoProvider>
        </AntdApp>
      </ConfigProvider>
    </BrowserRouter>
  </StrictMode>,
)
