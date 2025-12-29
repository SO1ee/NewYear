import { useContext } from "react"
import { nameContext } from '../App'
import './Section1.css'

export default function Section1({ scrollToSec }) {
    const name = useContext(nameContext)
    console.log("name", name)
    return (
        <>
            <div className="section1">
                <h2>Hey {name}!</h2>
                <h2>May this year tease, thrill, and surprise you in all the best ways.</h2>
                <button onClick={scrollToSec}>Gift !!</button>
            </div>
            
        </>
    )
}