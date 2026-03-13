import React, {useState} from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";

import Introduction from "./pages/Introduction";
import NoDependency from "./pages/NoDependency";
import EmptyDependency from "./pages/EmptyDependency";
import StateDependency from "./pages/StateDependency";
import ApiFetch from "./pages/ApiFetch";
import CleanupEffect from "./pages/CleanupEffect";

function App(){

const [page,setPage] = useState("intro")

const renderPage = () => {

switch(page){

case "nodep":
return <NoDependency/>

case "empty":
return <EmptyDependency/>

case "state":
return <StateDependency/>

case "api":
return <ApiFetch/>

case "cleanup":
return <CleanupEffect/>

default:
return <Introduction/>

}

}

return(

<div className="app">

<Sidebar setPage={setPage}/>

<div className="content">

{renderPage()}

</div>

</div>

)

}

export default App