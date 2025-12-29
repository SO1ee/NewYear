import './Card.css';
import { useRef, useState } from 'react';
export default function Card({ value }) { 
    const [isplaying , setIsplaying] = useState(false)
    const audioref = useRef();
    const handlePlay = () => { 
        if (audioref.current) { 
            audioref.current.play();
            setIsplaying(true)
        }
    }
    const handlePause = () => { 
        if (audioref.current) { 
            audioref.current.pause();
            audioref.current.currentTime = 0;
            setIsplaying(false)
        }
    }
    return (
        <>
            <div className="card">
                <img src={value.img} alt="Card 1" />
                <h4 className='month-level'>{value.month}</h4>
                { (isplaying)?<button className="play-btn" onClick={handlePause}>Pause</button>:<button className="play-btn" onClick={handlePlay}>Play</button>}
                <audio ref={audioref} src={value.song} />
            </div>
        </>
    )
}