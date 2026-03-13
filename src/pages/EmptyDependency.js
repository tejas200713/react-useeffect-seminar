import React,{useEffect} from "react";

function EmptyDependency(){

useEffect(()=>{
console.log("Runs only once")
},[])

return(

<div>

<h2>Empty Dependency []</h2>

<p>This runs only when component mounts.</p>

</div>

)

}

export default EmptyDependency