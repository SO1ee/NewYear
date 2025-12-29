import './Section2.css';
import Card from './Card.jsx'
import Note from './Note.jsx'
import OIP from '../assets/OIP.webp';
import OIP1 from '../assets/OIP-2.jpg';
import OIP3 from '../assets/OP-3.jpg';
import OIP4 from '../assets/OP-4.webp';
import OIP5 from '../assets/OP-5.webp';
import OIP6 from '../assets/OP-6.webp';
import OIP7 from '../assets/OP-7.webp';
import OIP8 from '../assets/OP-8.webp';
import OIP9 from '../assets/OP-9.webp';
import OIP10 from '../assets/OP-10.webp';
import OIP11 from '../assets/OP-11.webp';
import OIP12 from '../assets/OP-12.webp';
import song1 from '../assets/Jan.mp3';
import song2 from '../assets/Feb.mp3';
import song3 from '../assets/Mar.mp3';
import song4 from '../assets/Apr.mp3';
import song5 from '../assets/May.mp3';
import song6 from '../assets/June.mp3';
import song7 from '../assets/July.mp3';
import song8 from '../assets/Aug.mp3';
import song9 from '../assets/Sep.mp3';
import song10 from '../assets/Oct.mp3';
import song11 from '../assets/Nov.mp3';
import song12 from '../assets/Dec.mp3';


export default function Section2() {
    let cards = [{
        img: OIP,
        song: song1,
        month:'January'
    },
    {
       img: OIP1,
       song: song2,
       month:'February'
    },
    {
       img: OIP3,
       song: song3,
       month:'March'
    },
    {
       img: OIP4,
       song: song4,
       month:'April'
    },
    {
       img: OIP5,
       song: song5,
       month:'May'
       
    },
    {
       img: OIP6,
       song: song6,
       month:'June'
    },
    {
       img: OIP7,
       song: song7,
       month:'July'
    },
    {
       img: OIP8,
       song: song8,
       month:'August'
    },
    {
       img: OIP9,
       song: song9,
       month:'September'
    },
    {
       img: OIP10,
       song: song10,
       month:'October'
    },
    {
       img: OIP11,
       song: song11,
       month:'November'
        },
    {
       img: OIP12,
       song: song12,
       month:'December'
    }
    ]
    
    return (
        <>
            <div className='section2-1'>
                <Note/>
                <div className="section2">
                { 
                    cards.map((Item,index) => {
                        return (
                            <Card key={index} value={Item}/>
                        )
                        
                    })
                }
            </div>
            </div>
            
        </>
    )
}
