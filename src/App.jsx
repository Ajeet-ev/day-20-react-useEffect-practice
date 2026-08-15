import { useEffect } from "react";
import { useState } from "react";

function App(){
  const [users, setUsers] = useState([]);

  useEffect(()=>{
    console.log(users)
  },[users])

  useEffect(()=>{
    async function userdata(){
      try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await response.json();
        setUsers(data)
        console.log(users)
      }
      catch(error){
        console.log(error)
      }

    }
    userdata()
  },[])
  return(
    <>
    {
      users.map((user)=>{
           return(
            <div key={user.id}>
              <p>{user.name}</p>
              <p>{user.email}</p>
              <p>{user.phone}</p>
            </div>
           )
      })
    }
    </>
  )
}
export default App;