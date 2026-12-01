import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import './App.css'
import Apps from './App.jsx'
import { Provider } from 'react-redux'
import { store } from './Store.js'
import { BrowserRouter } from 'react-router-dom'
createRoot(document.getElementById('root')).render(
  <BrowserRouter>
  <Provider store={store}>
    <Apps/>
  </Provider>  
  </BrowserRouter>
,
)
