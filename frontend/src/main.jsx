import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import {BrowserRouter} from 'react-router-dom'
import { UserContextProvider } from './components/ContextApi/UserContext.jsx'
import { CartProvider } from './pages/CartContext.jsx'
import CartContext from './pages/CartContext.jsx'
createRoot(document.getElementById('root')).render(
  <CartProvider>
  <UserContextProvider>
    <BrowserRouter>
        <App />
    </BrowserRouter>,
  </UserContextProvider>
  </CartProvider>
)
