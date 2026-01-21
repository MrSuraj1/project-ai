import {Link} from 'react-router-dom';
export default function Leftr(){

return (
  <>
 <div className=" text-white bg-gray-100 border-2 h-190 border-white w-70">
  <h1 className="text-2xl font-bold mb-6 p-8 text-black">SMART_AI</h1>
    <span className="text-left text-[15px] font-semibold text-gray-500 ml-5">Analysis</span>
  <div className="flex flex-col  gap-4 ml-4 p-4 text-left">
   
    <Link to='/dashboard' className="text-gray-700 hover:text-green-900 hover:bg-green-200 rounded-b-sm p-2 cursor-pointer ">
      Dashboard
    </Link>
    <Link to='/dashboard/addExpanse' className="text-gray-700 hover:text-green-900 hover:bg-green-200 rounded-b-sm p-2 cursor-pointer">
    
      ADD Expense
    </Link>
    <Link to='/dashboard/addExpanse' className="text-gray-700 hover:text-green-900 hover:bg-green-200 rounded-b-sm p-2 cursor-pointer">
    
      Expanse Detail
    </Link>
    <a className="text-gray-700 hover:text-green-900 hover:bg-green-200 rounded-b-sm p-2 cursor-pointer">
      AI REDUCE EXPENSE
    </a>
    <a className="text-gray-700 hover:text-green-900 hover:bg-green-200 rounded-b-sm p-2 cursor-pointer">
      ADD INCOME
    </a>
    <a className="text-gray-700 hover:text-green-900 hover:bg-green-200 rounded-b-sm p-2 cursor-pointer">
      History
    </a>
  </div>



 
<div className="mt-auto mb-6">
        <span className="text-xs font-bold uppercase tracking-wider text-gray-500 ml-6 mb-2 block">
          Account
        </span>

        <div className="flex flex-col gap-2 px-4">
        
          <Link
            to="/profile"
            className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-300 transition-all"
          >
            <img
              className="h-10 w-10 rounded-full border border-gray-400"
              src="https://static.vecteezy.com/system/resources/previews/002/002/403/non_2x/man-with-beard-avatar-character-isolated-icon-free-vector.jpg"
              alt="User"
            />
            <div className="overflow-hidden">
              <p className="font-semibold text-gray-800 truncate">Sachin</p>
              <p className="text-xs text-gray-500">View Summary</p>
            </div>
          </Link>

        
          <button className="w-full text-left px-4 py-2 text-sm font-medium text-red-600 hover:bg-red-100 rounded-lg transition-colors mt-2">
            Logout →
          </button>
        </div>
      </div>




</div>

    
    
    
    
    </>
);




}