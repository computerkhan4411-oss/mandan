import React from "react";
import { useState, useEffect } from "react";
import { collection, getDocs, doc, deleteDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase/firestore";

const allofferpage = () => {
  let [monkey, setMonkey] = useState([]);
  let navigate = useNavigate();

  async function bannudata() {
    let khan = collection(db, "adilkhan");
    let snapshot = await getDocs(khan);
    let mouse = snapshot.docs.map((eachdata) => {
      return {
        id: eachdata.id,
        ...eachdata.data(),
      };
    });
    setMonkey(mouse);
  }

  useEffect(() => {
    bannudata();
  }, []);

  return (
    <div style={{ display: "flex", flexDirection: "row", gap: "10px" }}>
      {monkey.map((eachdata) => {
        return (
          <div key={eachdata.id} style={{ display: "flex", flexDirection: "column", gap: "8px", border: "1px solid black", width: "250px", minHeight: "200px", padding: "12px", borderRadius: "10px" }}>
            <h3>Offer Name: {eachdata.offerName}</h3>
            <p>Offer Description: {eachdata.offerDescription}</p>
            <p>Offer Price: {eachdata.offerPrice}</p>
            <p>Offer Category: {eachdata.offerCategory}</p>
            <div style={{ display: "flex", gap: "8px" }}>
              <button
                style={{ border: "1px solid black", backgroundColor: "lightgray", padding: "6px 10px", borderRadius: "6px", cursor: "pointer" }}
                onClick={() => navigate(`/offerupdatepage/${eachdata.id}`)}
              >
                Update Offer
              </button>
              <button
                style={{ border: "1px solid black", backgroundColor: "lightgray", padding: "6px 10px", borderRadius: "6px", cursor: "pointer" }}
                onClick={async () => {
                  try {
                    let offerLink = doc(db, "adilkhan", eachdata.id);
                    await deleteDoc(offerLink);
                    await bannudata();
                  } catch (err) {
                    console.log(err);
                    alert("Delete nahi hua: " + err.message);
                  }
                }}
              >
                Delete Offer
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default allofferpage;