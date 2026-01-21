import { AiTwotoneDollar } from "react-icons/ai";
import BarGraph from "./bargraph";
import PieGraph from "./pie-graph";


export default function Reftr(){

return (
  <>
 <div className=" text-white m-4 w-full">
  <h1 className="text-2xl font-bold mb-6 text-black">Dashboard</h1>


   <div className= "flex  w-full ml-4 ">

    <div className="border border-gray-300 rounded-b-lg m-2 p-4 text-black w-full max-w-xs">

  {/* Top Row */}
  <div className="flex items-center gap-2">
    <AiTwotoneDollar className="text-green-600 text-xl" />
    <p className="text-gray-500">Total Income</p>
  </div>

  {/* Amount */}
  <p className="mt-2 text-2xl font-semibold">
    92,000  <button className="text-sm font-light p-2  cursor-pointer float-right text-white bg-blue-700 rounded-sm  ">ADD INCOME</button>
  </p>

</div>


    <div className="border border-gray-300 rounded-b-lg m-2 p-4 text-black w-full max-w-xs">

  {/* Top Row */}
  <div className="flex items-center gap-2">
    <AiTwotoneDollar className="text-green-600 text-xl" />
    <p className="text-gray-500">Total expanse</p>
  </div>

  {/* Amount */}
  <p className="mt-2 text-2xl font-semibold">
    12,000
  </p>

</div>



    <div className="border border-gray-300 rounded-b-lg m-2 p-4 text-black w-full max-w-xs">

  {/* Top Row */}
  <div className="flex items-center gap-2">
    <AiTwotoneDollar className="text-green-600 text-xl" />
    <p className="text-gray-500">Last Month Expanse</p>
  </div>

  {/* Amount */}
  <p className="mt-2 text-2xl font-semibold">
    12,000
  </p>

</div>


    <div className="border border-gray-300 rounded-b-lg m-2 p-4 text-black w-full max-w-xs">

  {/* Top Row */}
  <div className="flex items-center gap-2">
    <AiTwotoneDollar className="text-green-600 text-xl" />
    <p className="text-gray-500">Last Month earning</p>
  </div>

  {/* Amount */}
  <p className="mt-2 text-2xl font-semibold">
    12,000
  </p>

</div>
    
   </div>
<hr></hr>

{/* noew */}
<div className="w-full  mt-10">
  
  <BarGraph className="h-96 w-6" />

</div>



<div className="w-96 mt-10 border-2">
  
  <PieGraph />

</div>

</div>

    
    
    
    
    </>
);




}