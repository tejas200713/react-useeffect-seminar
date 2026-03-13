import React,{useState,useEffect} from "react";

function ApiFetch(){

const [users,setUsers] = useState([])

useEffect(()=>{

fetch("https://jsonplaceholder.typicode.com/users")
.then(res=>res.json())
.then(data=>setUsers(data))

},[])

return(

<div>

<h2>Fetching Data using useEffect</h2>

<ul>

{users.map(user=>(
<li key={user.id}>{user.name}</li>
))}

</ul>

</div>

)

}

export default ApiFetch