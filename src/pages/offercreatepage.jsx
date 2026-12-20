import React from "react";
import { useState } from "react";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase/firestore";
import { useNavigate } from "react-router-dom";

const Offercreatepage = () => {
  let navigate = useNavigate();
  
  let [monkey, setMonkey] = useState({
    offerName: "",
    offerDescription: "",
    offerPrice: "",
    offerCategory: "",
  });

  return (
    <div>
      <div
        style={{ display: "flex", flexDirection: "column", gap: "10px", border: "1px solid black", width: "300px", padding: "20px", margin: "auto", marginTop: "100px", borderRadius: "10px" }}
      >
        <input
          onChange={(e) => setMonkey({ ...monkey, offerName: e.target.value })}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }}
          type="text"
          placeholder="Offer Name"
        />

        <input
          onChange={(e) => setMonkey({ ...monkey, offerDescription: e.target.value })}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }}
          type="text"
          placeholder="Offer Description"
        />

        <input
          onChange={(e) => setMonkey({ ...monkey, offerPrice: e.target.value })}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }}
          type="text"
          placeholder="Offer Price"
        />

        <select
          value={monkey.offerCategory}
          onChange={(e) => setMonkey({ ...monkey, offerCategory: e.target.value })}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }}
        >
          <option value="">Select Category</option>
          <option value="Food">Food</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
        </select>

        <button
        
          onClick={async () => {
            let offerCollection = collection(db, "adilkhan");
            await addDoc(offerCollection, monkey);
            navigate("/Allofferpage"); 
          }}
          style={{ padding: "10px", borderRadius: "5px", border: "1px solid black", backgroundColor: "lightgray" }}
        >
          Create Offer
        </button>
      </div>
    </div>
  );
};

export default Offercreatepage;