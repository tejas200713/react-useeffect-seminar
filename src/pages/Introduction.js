import React from "react";

function Introduction(){

return(

<div>

<h1>React useEffect Hook</h1>

<p>
useEffect is a React Hook that allows you to perform side effects
in functional components.
</p>

<h3>Side Effects Examples</h3>

<ul>
<li>API Calls</li>
<li>Timers</li>
<li>DOM Updates</li>
<li>Event Listeners</li>
</ul>

<h3>Syntax</h3>

<pre>
{`useEffect(()=>{
   // side effect code
}, [dependencies])`}
</pre>

</div>

)

}

export default Introduction