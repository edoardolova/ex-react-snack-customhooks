import { useEffect, useState } from "react";

export default function useKeyPress(keyPressed){
    const [isPressed, setIsPressed] = useState(false);

    useEffect(()=>{
        const handleKeyDown = (e)=>{
            if (e.key === keyPressed) {
                setIsPressed(true)
            }
        }
        const handleKeyUp = (e)=>{
            if (e.key === keyPressed) {
                setIsPressed(false)
            }
        }
        window.addEventListener('keydown', handleKeyDown)
        window.addEventListener('keyup', handleKeyUp)
        return ()=> {
            window.removeEventListener('keydown', handleKeyDown)
            window.removeEventListener('keyup', handleKeyUp)
        }
    },[])

    return isPressed
}