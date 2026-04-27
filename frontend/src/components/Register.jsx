import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Register(){
 
 const [username , setName] = useState("");
 const [password , setPassword] =useState("")
 const [email , setEmai] = useState("");
const navigate = useNavigate();
//  0784 023 440
 const handleSubmit = (e) =>{
  e.preventDefault();
  axios.post("http://localhost:7000/sunupa" , { username:username , password:password ,email:email}).then((response)=>{
    console.log(response.data)
    alert("create account seccussfull created ")
    navigate("/login");
  })
 }




  return(
    <>
    <form onSubmit={handleSubmit} className="form">
    <div className="login-card">
 
<h1 className="brand-name">Sunup</h1>

    <input type="text"  placeholder="username" onChange={(e) => setName(e.target.value)} required/><br /><br />
    <input type="text" placeholder="password" onChange={(e) => setPassword(e.target.value)} required/><br /><br />
    <input type="email" placeholder="email" onChange={(e) => setEmai(e.target.value)} required/><br /><br />
  <button type="submit" className="submit-btn" >sunup</button>
  <button onClick={() => navigate("/login")} className="submit-btn"> login</button>
 

  
</div>


</form>
 
    </>
  )
}
export default Register;