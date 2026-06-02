import { RouterProvider } from 'react-router'
import { router } from './Routes/auth.routes'
import { AuthProvider } from './Contex/authContext.jsx'

function App() {


  return (
    <AuthProvider>
      <RouterProvider router={router} />
    </AuthProvider>
  )
}

export default App
