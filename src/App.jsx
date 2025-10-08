import './App.css'
import { Routes , Route } from 'react-router-dom'
import History from './pages/History'
import ResumeGenerator from './pages/ResumeGenerator'
import UserForm from './pages/UserForm'
import Header from './components/Header'
import Footer from './components/Footer'
import Landing from './pages/Landing'
import { useState } from 'react';
import PageNotFound from './pages/PageNotFound'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Header/>
      <Routes>
        <Route path='/' element={<Landing/>}></Route>
        <Route path='/history' element={<History/>}></Route>
        <Route path='/resume' element={<ResumeGenerator/>}></Route>
        <Route path='/form' element={<UserForm/>}></Route>
        <Route path='/*' element={<PageNotFound/>}></Route>     

      </Routes>
      <Footer/>
    </>
  )
}

export default App
