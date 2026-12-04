import React from 'react'
import { useState } from 'react'
import {collection, addDoc} from 'firebase/firestore'
import { db } from '../firebase/firestore'

const attendence = () => {
   let [formdata, setFormdata] = useState({
      email: "",
      password:"",
    })
    
  return (
   <div>

    <div>
      
  
          <input 
           onChange={function(event) {
            setFormdata({...formdata, email: event.target.value})
          }}   

           type="text" placeholder="Enter text here..."
         
          />
  
          <button
           onClick={async function() {
            let collectionVariable = collection(db, "users")
            await addDoc(collectionVariable, formdata)
          }}>Submit</button>
  
  
          <button>click me</button>
  
  
  </div>
      </div>
    )
  }
  
export default attendence