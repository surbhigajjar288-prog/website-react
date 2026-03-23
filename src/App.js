import React from 'react'
import {BrowserRouter, Routes, Route} from "react-router-dom"
import Class from './Methods/Class'
import Func  from './Methods/Func'
import Home from './Pages/Home'
import About from  './Pages/About'
import Contact from './Pages/Contact'
import FAQ from './Pages/FAQ'
import Feedback from  './Pages/Feedback'
import Service  from './Pages/Service'
import Layout from "./Components/Layout"
import LifeCycle from './Methods/LifeCycle'
import Effect from './Methods/Effect'
import State from './Methods/State'
import Props from './Methods/Props'
import Params from './Methods/Params'
import Memo  from './Methods/Memo'
import Context from "./Methods/Context"
import ThemeComponent from './Methods/ThemeComponent'


const App = () => {
  return (
    <>
    <BrowserRouter>
    <Routes> 

      {/* // methods routing */}
      <Route path='/themecomponent' element={<ThemeComponent/>}/>
      <Route path="/func" element={<Func />} />
      <Route path="/class" element={<Class />} />

      {/* // page routing */}
      <Route path="/" element={<Layout />}>

      <Route index element={<Home/>} />
      <Route path="/about" element={<About/>}/>
      <Route path="/contact"  element={<Contact/>}/>
      <Route path="/faq" element={<FAQ />}/>
      <Route path="/feedback" element={<Feedback/>}/>
      <Route path="/service"  element={<Service/>}/>
      <Route path="/lifecycle" element={<LifeCycle/>}/>
      <Route path="/state" element={<State/>}/>
      <Route path="/effect" element={<Effect/>}/>
      <Route path="/props" element={<Props/>}/>
      <Route path="/params" element={<Params/>}/>
      <Route path="/memo" element={<Memo/>}/>
      <Route path='/context' element={<Context/>}/>
      


       </Route>
   </Routes>
</BrowserRouter>
</>
  )
}

export default App;