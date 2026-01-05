import { useEffect, useState } from "react"
import { Signal } from "../Signal/Signal"

export const Traffic = ({lights = ['green', 'yellow', 'red']}) => {
    const [active, setActive] = useState(0);
    useEffect(() => {
        const intervalID = setInterval(() => {
            setActive((prevActive) => {
                return (prevActive+1) % lights.length;
            })
        },1000)
        return () => {
            clearInterval(intervalID);
        }
    },[])
    return (
        <div>
            <h1>Traffic Component</h1>
            {
                lights.map((color,index) => {return <Signal isActive={active===index} key={index} color={color}/>})
            }
        </div>
    )
}

