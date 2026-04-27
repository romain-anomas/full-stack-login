import { useState } from "react";
import axios from "axios";
import { useEffect } from "react";

function Example(){
const [username , setName] = useState("");
const [password , setPassword] = useState("");
const handleSubmit=(e) =>{
    e.prevent.default()

    axios.post("http://localhost:3000/3000" , {username:username , password:password}) .then((response)=>{
        console.log("correctly inserted");
        alert("hello guys")
    })
}
return(
<>
<form className="app" onSubmit={handleSubmit}>
<h1>registaration</h1>

<input type="text" placeholder="username" value={username} onChange={(e)=> setName(e.target.value)} />
<input type="text" placeholder="password" value={password} onChange={(e)=> setPassword(e.target.value)} />
<button type="submit">record</button>
</form>
</>

)

}

export default Example;