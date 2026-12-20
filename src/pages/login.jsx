import React from "react";
import { useState } from "react";
import { collection, getDocs, query, where } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useNavigate } from "react-router-dom";

const login = () => {
  const navigate = useNavigate();
  let [jan, setJan] = useState({
    email: "",
    password: "",
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", border: "1px solid black", width: "300px", padding: "20px", margin: "auto", marginTop: "100px", borderRadius: "10px" }}>
      <input style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }} type="text" placeholder="email" onChange={(e) => setJan({ ...jan, email: e.target.value })} />
      <input style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }} type="password" placeholder="password" onChange={(e) => setJan({ ...jan, password: e.target.value })} />

      <button
        style={{ padding: "10px", borderRadius: "5px", border: "1px solid black", backgroundColor: "lightgray" }}
        onClick={async () => {
          let userkadeta = collection(db, "bannu");

          let pen = query(
            userkadeta,
            where("email", "==", jan.email),
            where("password", "==", jan.password)
          );
          let snapshot = await getDocs(pen);

          if (snapshot.docs.length > 0) {
            alert("Login successful");
            navigate("/offercreatepage");
          } else {
            alert("Invalid email or password");
          }
        }}
      >
        Login
      </button>
    </div>
  );
};

export default login;