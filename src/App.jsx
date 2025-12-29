import { createContext, useRef, useState } from 'react';
import './App.css'
import Section1 from './components/Section1';
import Section2 from './components/Section2';
export const nameContext = createContext();

function App() {
  const sectionRef = useRef(null);
  const [name, setName] = useState(""); // will need it to user name
  const [submited, setSubmitted] = useState(false) //to track if name is submitted or not.
  const hearts = ["💖", "💗", "💓", "❤️", "💕"];

  const handleSubmit = (e) => { 
    e.preventDefault(); // to stop browser's default behaviour[stoping from page refresh]  
    if (name.trim()) { 
      setSubmitted(true);
    }
  }

  if (!submited) { 
    return (
      <div className='overlay'>
        <div className='modal'>
          <h2>umm..What should I call you</h2>
          <form onSubmit={handleSubmit}>
            <input
              type='text'
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder='Your name'
            ></input>
            <button type='submit'>Start</button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <>
      <div className='hearts'>
        {hearts.map((currentValue, index) => { 
          return (
            <span key={index} style={{position:"absolute",left:`${20*index}%`, animationDelay:`${index*2}s`}}>
              {currentValue}
            </span>
          )
        })}
        <nameContext.Provider value={name}>
          <Section1 scrollToSec={() => sectionRef.current.scrollIntoView({ behavior: 'smooth' })}/> 
          <div ref={sectionRef}><Section2/></div>
        </nameContext.Provider>
        
        
     </div>
    </>
  )
}

export default App
