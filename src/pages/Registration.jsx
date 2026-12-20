import React from "react";
import { useState,useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useNavigate } from "react-router-dom";

const Registration = () => {
  let navigate = useNavigate();

  let [data, setData] = useState([]);

    let [name, setName] = useState({
        name: "",
        email: "",
        password: ""
    });

    useEffect(() => {
      async function bannudata() {
        let khan = collection(db, "bannu");
        let snapshot = await getDocs(khan);
        let data = snapshot.docs.map ((eachdata)=>{
          return {
            id: eachdata.id,
            ...eachdata.data()
            
          };
        });

        setData(data);
        
        
      }
      bannudata();

    }, [])
      

  return (


    <div>

      


      <div style={{ display: "flex", flexDirection: "column", gap: "10px",border:"1px solid black",width:"300px",padding:"20px",margin:"auto",marginTop:"100px",borderRadius:"10px" }}>

        <input
        style={{padding:"10px",borderRadius:"5px",border:"1px solid black"}}
         type="text" placeholder="Name" 
          onChange={(e) => setName({...name, name: e.target.value})} />

        <input
         style={{padding:"10px",borderRadius:"5px",border:"1px solid black"}}
         type="email" placeholder="Email" 
         onChange={(e) => setName({...name, email: e.target.value})} />

        <input
         style={{padding:"10px",borderRadius:"5px",border:"1px solid black"}}
         type="password" placeholder="Password" 
        onChange={(e) => setName({...name, password: e.target.value})} />



        <button
        onClick={async () => {
            let khan =collection(db, "bannu")
            await addDoc(khan, name)

            navigate("/login");

        }}

        
        
        >Register</button>

      </div>


    </div>
  );
};

export default Registration;
