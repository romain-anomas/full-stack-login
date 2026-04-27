import { useState } from "react";

import axios from "axios";
import { useEffect } from "react"; 

function Form() {
  const [username, setName] = useState("");
  const [password, setPassword] = useState("");

const [list, setList] = useState([]);

  const handleSubmit = (e) => {
    e.preventDefault(); 

    axios.post("http://localhost:3000/create", {username: username, password: password}).then((response) => {
      console.log(response.data);
      alert("User created successfully");

    // setName("");
    // setPassword("");
    })
  
  };

useEffect(() => {
  axios.get("http://localhost:3000/select")
    .then((response) => {
      setList(response.data);
      
    })
   
}, []);


  return (
    
    <>
    <form className="form" onSubmit={handleSubmit}>
      <h1>Register</h1>

      <input type="text" placeholder="Name" value={username} onChange={(e) => setName(e.target.value)}/>

      <input type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />

      <button type="submit">Submit</button>

    
 
    </form>
    
    <table cellPadding="2" cellSpacing="1" border="1">
<th>username</th>
<th>password</th>
<th rowSpan="1">action</th>

 <tbody>
        {
            list.map((val, index) => {
                return (
                    <tr key={index}>
                      <td>{index + 1}</td>
                        <td>{val.username}</td>
                        <td>{val.password}</td> 
                     <td><button >update</button></td>
                      <td><button >Delete</button></td>
                       
                    </tr>
) 
            })
        }
    </tbody>
    </table>
    
    
    
   
    </>
  
   
  );
}
 

export default Form;