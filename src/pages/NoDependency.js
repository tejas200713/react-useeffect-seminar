import React,{useState,useEffect} from "react";

function NoDependency(){

const [count,setCount] = useState(0)

useEffect(()=>{
console.log("Effect executed")
})

return(

<div>

<h2>No Dependency Array</h2>

<p>Runs after EVERY render</p>

<h3>Count: {count}</h3>

<button onClick={()=>setCount(count+1)}>Increase</button>

</div>

)

}

export default NoDependency