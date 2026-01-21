import { Link } from 'react-router-dom';
import Navbar from '../componenet/Nabar'
import { AiOutlineUser, AiTwotoneEdit } from "react-icons/ai";

export default function Signup() {
  return (
    <>
      <Navbar />

      <div className="min-h-screen w-full bg-gradient-to-r from-blue-500 to-pink-500 flex items-center justify-center">
        <div className="w-full max-w-6xl flex flex-col md:flex-row p-6 gap-6">

          {/* LEFT SECTION WITH IMAGE */}
          <div className="relative md:w-2/3 min-h-[400px] rounded-2xl overflow-hidden">

            {/* Background Image */}
            <img
              src="https://img.freepik.com/free-vector/gradient-minimalist-background_23-2150012324.jpg?t=st=1768649229~exp=1768652829~hmac=0ce7973448d7445cb2d252459bc8a8d57fba3d528ba65596f1f426b680cb2ef6&w=1060"
              alt="Background"
              className="absolute inset-0 w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/10"></div>

            {/* Content */}
            <div className="relative text-center text-white p-10 flex flex-col justify-center h-full">
              <h1 className="text-3xl font-semibold">
                Welcome to AI SMART EXPENSE
              </h1>
              <p className="mt-6 text-lg">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                Minima ea ducimus quasi aperiam incidunt, vitae nisi modi.
              </p>
            </div>
          </div>

          {/* RIGHT LOGIN FORM */}
          <div className="flex-1 bg-white rounded-2xl p-10 flex items-center justify-center">
            <form className="w-80 space-y-4 text-center">

              <h1 className="text-pink-600 text-2xl font-semibold">
                User Register
              </h1>

                <div className="flex items-center bg-gray-200 rounded-2xl p-2">
                <AiOutlineUser className="text-gray-500 mr-2 text-xl" />
                <input
                  type="text"
                  placeholder="Name"
                  className="bg-transparent flex-1 outline-none"
                />
              </div>

                <div className="flex items-center bg-gray-200 rounded-2xl p-2">
                <AiOutlineUser className="text-gray-500 mr-2 text-xl" />
                <input
                  type="text"
                  placeholder="contactnO"
                  className="bg-transparent flex-1 outline-none"
                />
              </div>


                  

              {/* Username */}
              <div className="flex items-center bg-gray-200 rounded-2xl p-2">
                <AiOutlineUser className="text-gray-500 mr-2 text-xl" />
                <input
                  type="text"
                  placeholder="Username"
                  className="bg-transparent flex-1 outline-none"
                />
              </div>

              {/* Password */}
              <div className="flex items-center bg-gray-200 rounded-2xl p-2">
                <AiTwotoneEdit className="text-gray-500 mr-2 text-xl" />
                <input
                  type="password"
                  placeholder="Password"
                  className="bg-transparent flex-1 outline-none"
                />
              </div>

              {/* Remember & Forgot */}
              <div className="flex justify-between text-sm text-gray-600">
                <label className="flex items-center gap-1">
                  <input type="checkbox" />
                  Remember me
                </label>
                <span className="cursor-pointer hover:text-blue-500">
                  Forgot password?
                </span>
              </div>

              {/* Button */}
              <button className="mt-2 bg-blue-500 text-white w-full py-2 rounded hover:bg-blue-600 transition">
                Signup
              </button>
            <Link to='/Login'> <p className='flex-1'>IF Account Resigter <span className='text-blue-700'> Login </span></p></Link>
          </form>
          </div>

        </div>
      </div>
    </>
  );
}
