import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './Pages/LoginPage/LoginPage';
import Dashboard from './Pages/Admin/Dashboard/Dashboard';
function App() {

  return (
    <>
      <Router basename='/Diab-rebuilding'>
        <Routes>
          <Route path='/admin/login' element={<LoginPage />}/>
          <Route path='/admin/dashboard' element={<Dashboard />}/>
        </Routes>
      </Router>
    </>
  )
}

export default App
