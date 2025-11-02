import { useEffect, useState } from "react";

export default function useCustomPointe(component='🤖'){
    const [pos, setPos] = useState({x:0, y:0})
    
    useEffect(()=>{
        const handleMouseMove = (e)=>{
            setPos({
                x: e.clientX,
                y: e.clientY,
            })
        }
         document.body.style.cursor = "none";
        window.addEventListener('mousemove', handleMouseMove);
        return ()=>{
            window.removeEventListener('mousemove', handleMouseMove);
        }   
    },[])

    return (
        <div
            style={{
                position: "fixed",
                top: pos.y,
                left: pos.x,
                transform: "translate(-50%, -50%)",
                pointerEvents: "none",
                fontSize: "2rem",
                cursor:'none',
            }}
        >
            {component}
        </div>
  );


}