
import './App.css'
import Header from './components/Header'
import Body from './components/Body'
import { Outlet } from 'react-router-dom'



function App() {
  

  return (
    <>
      <div>
        <Header/>
        <Outlet/>
        <h1>Footer</h1>
      </div>
    </>
  )
}

export default App
