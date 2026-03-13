import React,{useState,useEffect} from "react";

function StateDependency(){

const [count,setCount] = useState(0)

useEffect(()=>{
console.log("Count changed:",count)
},[count])

return(

<div>

<h2>Dependency on State</h2>

<h3>{count}</h3>

<button onClick={()=>setCount(count+1)}>Increase</button>

</div>

)

}

export default StateDependency