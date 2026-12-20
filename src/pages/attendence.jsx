import React from 'react'
import { collection } from 'firebase/firestore'
import { db } from '../firebase/firestore'
import { addDoc } from 'firebase/firestore'

const attendence = () => {


  return (
    <div>
      <button
      onClick={async () => {
        let data = {
          name: "adil khan ",
          rollno: "12",
          subject: "devolopment",
        }
        console.log(data)

      let datasend = collection(db, "new")
      await addDoc(datasend, data)


      }}>

        click me

      </button>
    </div>
  )
}

export default attendence