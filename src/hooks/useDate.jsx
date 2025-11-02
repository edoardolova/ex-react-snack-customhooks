import { useEffect, useState } from "react";

export default function useDate(){
    const [currentDate, setCurrentdate] = useState(new Date())

    useEffect(()=>{
        const oneSecInterval = setInterval(() => {
            setCurrentdate(new Date())
        }, 1000);

        return () => clearInterval(oneSecInterval);
    },[])

    return currentDate
}