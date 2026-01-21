import NavBar from './components/NavBar/navbar'
import MainPart from './components/MainPart/mainPart'
import AboutUs from './components/AboutUs/aboutsus'
import Menu from './components/Menu/Menu'
import DoorDash from './components/DoorDash/DoorDash'
import { useOnInView } from 'react-intersection-observer'
import './App.css'

function App() {


  const trackingRef = useOnInView((inView, entry)=>{
    if(inView){
      entry.target.classList.add('show')
    }else{
      entry.target.classList.remove('show')
    }
  }, {
    threshold: 0.3,
  })
  const imageRef = useOnInView((inView, entry)=>{
    if(inView){
      entry.target.classList.add('show')
    }else{
      entry.target.classList.remove('show')
    }
  }, {
    rootMargin: '0px 0px -128px 0px',
    triggerOnce: true
  })

  return (
    <>
    <NavBar />
    <MainPart />
    <AboutUs ref={trackingRef} ref2={imageRef}/>
    <Menu />
    <DoorDash />
    </>
  )
}

export default App
