import React from "react";
import { useState, useEffect } from "react";
import { doc, getDoc, updateDoc } from "firebase/firestore";
import { useNavigate, useParams } from "react-router-dom";
import { db } from "../firebase/firestore";

const offerupdatepage = () => {
  let { id } = useParams();
  let navigate = useNavigate();
  let [offer, setOffer] = useState({
    offerName: "",
    offerDescription: "",
    offerPrice: "",
  });

  useEffect(() => {
    async function loadOffer() {
      let offer = doc(db, "adilkhan", id);
      let snap = await getDoc(offer);
      if (snap.exists()) {
        let data = snap.data();
        setOffer({
          offerName: data.offerName || "",
          offerDescription: data.offerDescription || "",
          offerPrice: data.offerPrice || "",
        });
      }
    }
    loadOffer();
  }, [id]);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "10px", border: "1px solid black", width: "320px", padding: "20px", margin: "auto", marginTop: "80px", borderRadius: "10px" }}>
      <h3>Update Offer</h3>
      <input style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }} type="text" placeholder="Offer Name" value={offer.offerName} onChange={(e) => setOffer({ ...offer, offerName: e.target.value })} />
      <input style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }} type="text" placeholder="Offer Description" value={offer.offerDescription} onChange={(e) => setOffer({ ...offer, offerDescription: e.target.value })} />
      <input style={{ padding: "10px", borderRadius: "5px", border: "1px solid black" }} type="text" placeholder="Offer Price" value={offer.offerPrice} onChange={(e) => setOffer({ ...offer, offerPrice: e.target.value })} />
      <button
        style={{ padding: "10px", borderRadius: "5px", border: "1px solid black", backgroundColor: "lightgray", cursor: "pointer" }}
        onClick={async () => {
          try {
            let offerRef = doc(db, "adilkhan", id);
            await updateDoc(offerRef, {
              offerName: offer.offerName,
              offerDescription: offer.offerDescription,
              offerPrice: offer.offerPrice,
            });
            alert("Offer updated");
            navigate("/allofferpage");
          } catch (err) {
            console.log(err);
            alert("Update nahi hua: " + err.message);
          }
        }}
      >
        Save Update
      </button>
    </div>
  );
};

export default offerupdatepage;