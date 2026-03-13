import React,{useState,useEffect} from "react";

function CleanupEffect(){

const [time,setTime] = useState(0)

useEffect(()=>{

const timer = setInterval(()=>{
setTime(t=>t+1)
},1000)

return ()=>{
clearInterval(timer)
}

},[])

return(

<div>

<h2>Cleanup Function</h2>

<h3>Timer: {time}</h3>

</div>

)

}

export default CleanupEffect