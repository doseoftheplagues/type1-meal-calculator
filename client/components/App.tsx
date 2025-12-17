import { Outlet } from 'react-router'
import { Header } from './Header'

function App() {
  return (
    <div className="">
      <Header />
      <Outlet />
    </div>
  )
}

export default App
