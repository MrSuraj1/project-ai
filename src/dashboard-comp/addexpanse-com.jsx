import { useEffect, useState } from "react";

export default function AddCom() {
  const [Exp, setExp] = useState(false);

  const [local , Setlocal] = useState(false);

  const [localdata, Setlocaldata] = useState([]);
    
  const [FormData , SetFormdata ] = useState({
    name : "",
    amount : "",
    category: "",
    date : "",
  });

  const Inputhandler = (e) => {
    const {name, value} = e.target;
    SetFormdata((prev) => ({...prev , [name] : value}));
  };

  const show = () => {
    if(!FormData.name || !FormData.amount){
      alert("Please fill name and amount");
      return;
    }

    // 1️⃣ Get existing data from localStorage
    const existingData = JSON.parse(localStorage.getItem("expenses")) || [];

    // 2️⃣ Add new expense
    existingData.push(FormData);

    // 3️⃣ Save back to localStorage
    localStorage.setItem("expenses", JSON.stringify(existingData));

    alert("Expense added!");

        Setlocaldata(existingData)

    // 4️⃣ Reset form and hide
    SetFormdata({name:"", amount:"", date:"", category:""});
  
    console.log("Saved expense:", FormData);  

};

useEffect(()=>{
  
  
    const expansehave = JSON.parse(localStorage.getItem("expenses")) || [] ;
     
     console.log(expansehave);
        
     Setlocaldata(expansehave);

    } , [])

  return (
    <div className="text-white m-4 w-full p-4">
      <h1 className="text-2xl font-bold mb-6 text-black">Add Expanse</h1>

      <button
        onClick={()=>setExp(!Exp)}
        className="bg-blue-800 text-white p-2 rounded-b-lg cursor-pointer"
      >
        ADD EXPANSE
      </button>

      {Exp && (
        <div className="bg-gray-100 p-4 rounded-lg text-black mt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label>Expanse name</label>
              <input
                type="text"
                name="name"
                value={FormData.name}
                onChange={Inputhandler}
                className="bg-white p-2 border rounded w-full mt-1"
              />
            </div>

            <div>
              <label>Amount</label>
              <input
                type="number"
                name="amount"
                value={FormData.amount}
                onChange={Inputhandler}
                className="bg-white p-2 border rounded w-full mt-1"
              />
            </div>

            <div>
              <label>Category</label>
              <select
                name="category"
                value={FormData.category}
                onChange={Inputhandler}
                className="bg-white p-2 border rounded w-full mt-1"
              >
                <option value="">Select Category</option>
                <option value="movie">Movie</option>
                <option value="food">Food</option>
                <option value="travel">Travel</option>
                <option value="shopping">Shopping</option>
              </select>
            </div>

            <div>
              <label>Date</label>
              <input
                type="date"
                name="date"
                value={FormData.date}
                onChange={Inputhandler}
                className="bg-white p-2 border rounded w-full mt-1"
              />
            </div>
          </div>

          <button
            onClick={show}
            className="bg-green-600 text-white px-4 py-2 rounded mt-4"
          >
            Save
          </button>
        </div>
      )}


      {
        localdata.length === 0 ? ( <p> No product item </p>) : (

        localdata.map((item , index) => 
          (
                      <div className="text-black w-full mt-8" key={index}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }} >
              <thead>
          <tr style={{ backgroundColor: '#f2f2f2', textAlign: 'left' }}>
            <th >ID</th>
          
            <th className="ml-6" >Name</th>
            <th >Amount</th>
            <th >Date</th>
          </tr>
        </thead>
        <tbody className="p-4">
            <tr className="p-4" style={{ borderBottom: '1px solid #ddd' }}>
              <td className="p-4" >1</td>
              <td  >{item.name}</td>
              <td >{item.amount}</td>
              <td >{item.date}</td>
            </tr>
          
        </tbody>
            </table>
            
          </div>
          )
        )


        )
      }

    </div>



  );
}


// import { useState } from "react";

// export default function AddCom() {
//   const [isVisible, setIsVisible] = useState(false);
  
//   // Single state object for all form fields
//   const [formData, setFormData] = useState({
//     name: "",
//     amount: "",
//     category: "",
//     date: ""
//   });

//   const handleInputChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSave = () => {
//     if (!formData.name || !formData.amount) {
//       alert("Please fill in the name and amount.");
//       return;
//     }
//     console.log("Saving Expense:", formData);
//     // Reset form and hide after saving
//     setFormData({ name: "", amount: "", category: "", date: "" });
//     setIsVisible(false);
//   };

//   return (
//     <div className="max-w-4xl m-4 p-4">
//       <h1 className="text-2xl font-bold mb-4 text-gray-800">Expense Tracker</h1>
      
//       <button
//         onClick={() => setIsVisible(!isVisible)}
//         className="bg-blue-700 hover:bg-blue-800 text-white font-medium py-2 px-6 rounded-lg transition-colors"
//       >
//         {isVisible ? "CLOSE FORM" : "ADD EXPENSE"}
//       </button>

//       {isVisible && (
//         <div className="mt-6 bg-gray-50 p-6 rounded-xl border border-gray-200 shadow-sm">
//           <p className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">New Entry</p>
          
//           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-end">
//             {/* Expense Name */}
//             <div className="flex flex-col">
//               <label htmlFor="name" className="text-sm mb-1 text-gray-700">Expense Name</label>
//               <input
//                 id="name"
//                 name="name"
//                 type="text"
//                 value={formData.name}
//                 onChange={handleInputChange}
//                 className="p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
//                 placeholder="e.g. Popcorn"
//               />
//             </div>

//             {/* Amount */}
//             <div className="flex flex-col">
//               <label htmlFor="amount" className="text-sm mb-1 text-gray-700">Amount</label>
//               <input
//                 id="amount"
//                 name="amount"
//                 type="number"
//                 value={formData.amount}
//                 onChange={handleInputChange}
//                 className="p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
//                 placeholder="0.00"
//               />
//             </div>

//             {/* Category */}
//             <div className="flex flex-col">
//               <label htmlFor="category" className="text-sm mb-1 text-gray-700">Category</label>
//               <select
//                 id="category"
//                 name="category"
//                 value={formData.category}
//                 onChange={handleInputChange}
//                 className="p-2 border rounded-md bg-white focus:ring-2 focus:ring-blue-500 outline-none"
//               >
//                 <option value="">Select Category</option>
//                 <option value="movie">Movie</option>
//                 <option value="food">Food</option>
//                 <option value="travel">Travel</option>
//                 <option value="shopping">Shopping</option>
//               </select>
//             </div>

//             {/* Date */}
//             <div className="flex flex-col">
//               <label htmlFor="date" className="text-sm mb-1 text-gray-700">Date</label>
//               <input
//                 id="date"
//                 name="date"
//                 type="date"
//                 value={formData.date}
//                 onChange={handleInputChange}
//                 className="p-2 border rounded-md focus:ring-2 focus:ring-blue-500 outline-none"
//               />
//             </div>
//           </div>

//           <button 
//             onClick={handleSave}
//             className="mt-6 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-8 rounded-md transition-colors w-full md:w-auto"
//           >
//             Save Expense
//           </button>
//         </div>
//       )}
//     </div>
//   );
// }