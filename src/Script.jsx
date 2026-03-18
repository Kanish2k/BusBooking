import { useState } from "react";

function Script(){
    const [popup,setPopup]=useState(false)
    return(
     <div className="Scriptbtn"> 
     <button className="Scriptbtn7" onClick={()=>setPopup(true)}>Book Your Tour✈️</button>
     {popup && (
        <div className="Scriptbtn1">
            <div className="Scriptbtn2">
                <h3>Book Your Slot</h3>
                <h5>Purpose</h5>
        <select>
            <option >...</option>
            <option > ✓Industrial Tour</option>
            <option >✓Local Trips</option>
            <option >✓Daily Travel</option>
        </select>
        <div className="Scriptbtn3">
            <h5>Departure</h5>
            <input type="text" placeholder="From" />« »
            <input type="text" placeholder="To" />
            </div>
        <div className="Scriptbtn4">
             <h5>Mode of Journey</h5>
              <select>
            <option >...</option>
            <option > ▸Bus</option>
            <option > ▸Train</option>
            <option > ▸Traveller/Cab</option>
        </select>
        <br /> <br />
        <div className="Scriptbtn5">
            <button className="Scriptbtn6">Submit</button>
            <button onClick={()=>setPopup(false)} className="Scriptbtn6">Back</button>
        </div>
        </div>
        </div>
        </div>
    )}<button className="Scriptbtn7" onClick={()=>window.open("https://www.instagram.com/")}>Visit us→</button>
     
     </div>
    )
}
export default Script;