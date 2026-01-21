import { Link } from "react-router-dom";

export default function Mid() {
  return (
<>
<div className="bg-white flex flex-col sm:flex-row items-center m-6 p-6 gap-6">
      
      {/* Text Section */}
      <div className="sm:w-2/3">
        <h1 className="text-3xl font-bold mb-4">
          SAVE INCOME | ANALYZE DAILY EXPENSE
        </h1>
        <p className="text-gray-700 mb-4">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Itaque unde mollitia similique aperiam sint? 
          Saepe molestiae corporis animi eos pariatur dolor itaque. Neque aut possimus odit error rerum. Natus, quidem.
        </p>

        {/* Button */}
       <Link to='/Login'> <button className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700 transition-colors">
          Get Started
        </button></Link>
      </div>

      {/* Image Section */}
      <div className="sm:w-1/3 shadow-2xl rounded-lg p-2 flex justify-center">
        <img 
          src="https://i.pinimg.com/originals/dd/7f/e2/dd7fe2bebc1e730a18fbdb4860dd6f68.gif" 
          alt="Finance GIF" 
          className="rounded-lg"
        />
      </div>
      
    </div>
<div className="my-8 px-6">
      <h1 className="text-3xl text-center font-bold mb-6">
        Analysis Expenses
      </h1>

      <div className="flex flex-col sm:flex-row gap-6">

        {/* Card 1 */}
        <div className="flex-1 shadow-2xl rounded-lg p-4 flex justify-center items-center bg-white">
          <img 
            src="https://images.pexels.com/photos/28760176/pexels-photo-28760176.jpeg" 
            alt="Finance GIF" 
            className="rounded-lg"
          />
        </div>

        {/* Card 2 */}
        <div className="flex-1 shadow-2xl rounded-lg p-4 flex justify-center items-center bg-white">
          <img 
            src="https://cdn.dribbble.com/userupload/24671485/file/original-eab0d23efeee67138dbc4472067c3623.jpg?format=webp&resize=320x240&vertical=center" 
            alt="Finance GIF" 
            className="rounded-lg"
          />
        </div>

        {/* Card 3 */}
        <div className="flex-1 shadow-2xl rounded-lg p-4 flex justify-center items-center bg-white">
          <img 
            src="https://www.shutterstock.com/image-vector/daily-expenses-concept-icons-over-260nw-1676044777.jpg" 
            alt="Finance GIF" 
            className="rounded-lg"
          />
        </div>

      </div>
    </div>    
      </>  
);
}
