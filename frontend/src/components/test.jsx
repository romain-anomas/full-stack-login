
import { useState } from "react";
import axios, { Axios } from "axios";
import { useEffect } from "react";

function Test(){
 const [username, setName] = useState("");
  const [password, setPassword] = useState("");

const [list, setList] = useState([]);

const [selectedId, setSelectedId] = useState(null);

const handleUpdate = (id) => { setSelectedId(id);
 

  const user = list.find((val) => val.id === id);
  setName(user.username);
  setPassword(user.password);
};

 const handleDelete = (id)=>{setSelectedId(id);
  const user = list.find((val) => val.id === id);
   axios.delete(`http://localhost:3000/delete/${selectedId}`)
      .then((res) => {
        alert(res.data.message);
        setSelectedId(null);
        axios.get("http://localhost:3000/select").then((response) => setList(response.data));
      });
 }

 const handleSubmit = (e) => {
  e.preventDefault();
 

  if (selectedId) {
  
    axios.put(`http://localhost:3000/update/${selectedId}`, { username, password })
      .then((res) => {
        alert(res.data.message);
        setSelectedId(null);
        setName("");
        setPassword("");
        axios.get("http://localhost:3000/select").then((response) => setList(response.data));
      });
  } else {
   
    axios.post("http://localhost:3000/create", { username, password }).then((response) => {
        alert("User created successfully");
        setName("");
        setPassword("");
        axios.get("http://localhost:3000/select").then((response) => setList(response.data));
      });
  }
};


useEffect(() =>{
  axios.get("http://localhost:3000/select") .then((response)=>{
    setList(response.data);
  })
}, []);




return(
  <>
  <form className="form" onSubmit={handleSubmit}>
  <h1>update and insert data</h1>
  
<input type="text" placeholder="username"   value={username}  onChange={(e) => setName(e.target.value)}/>
<input type="text" placeholder="password" value={password} onChange={(e) => setPassword(e.target.value)} />
<button type="submit">record yours</button>


  </form>
 <table border="1">
  <th>number</th>
<th>servce number</th>
<th>service price</th>
<th>action</th>

 <tbody>
  {
    list.map((val , index )=>{
      return(
      <tr >
        <td>{index +1}</td>
  <td>{val.username}</td>
  <td>{val.password}</td>

  <td><button onClick={() => handleUpdate(val.id)}>update</button></td>

  <td><button onClick={() => handleDelete(val.id)}>delete</button></td>
</tr>
      )
    })
  }
 </tbody>
 </table>

  </>
)

}

export default  Test;