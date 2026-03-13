import React from "react";

function Sidebar({setPage}){

return(

<div className="sidebar">

<h2>useEffect Seminar</h2>

<button onClick={()=>setPage("intro")}>Introduction</button>

<button onClick={()=>setPage("nodep")}>No Dependency</button>

<button onClick={()=>setPage("empty")}>Empty Dependency</button>

<button onClick={()=>setPage("state")}>State Dependency</button>

<button onClick={()=>setPage("api")}>API Fetch</button>

<button onClick={()=>setPage("cleanup")}>Cleanup Function</button>

</div>

)

}

export default Sidebar