import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Header from './components/Header.jsx'
import About from './components/About.jsx'
import Body from './components/Body.jsx'
import ErrorPage from './components/ErrorPage.jsx'
import Cart from './components/Cart.jsx'
import ProductDetails from './components/ProductDetails.jsx'
import { Provider } from 'react-redux'
import appStore from './store/appStore.js'

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    children: [{
      path: '/',
      element: <Body />
    },

    {
      path: '/about',
      element: <About />

    },
    {
      path: '/cart',
      element: <Cart />

    },
    {
      path: '/products/:productId',
      element: <ProductDetails />

    },
    ],
    errorElement:<ErrorPage/>
  },

])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Provider store={appStore}>
      <RouterProvider router={appRouter} />
    </Provider>
    
  </StrictMode>,
)
