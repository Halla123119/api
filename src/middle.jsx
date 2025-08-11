import pic3 from "./images/image.png"
function Middle(){
    return <div className="sm:flex justify-around items-center mt-44">
    <div className="sm:text-5xl ml-6 sm:ml-0">
      <h1 className="font-bold">Best Place For <br /> Shopping In Your Area</h1>
    <p className="text-3xl font-extralight pt-5">We got you everything that you need. visit us any <br /> whare and any time</p>
    <button  className="bg-purple-950 text-white py-2 px-10 rounded-xl text-2xl mt-6">Explore More</button>
    </div>

    <div>
      <img className="sm:w-[500px] sm:h-[400px] w-[300px] h-[200px] ml-5 sm:ml-0 rounded-lg sm:mt-0 mt-10" src={pic3} alt="" />
    </div>
   </div>
   
}

export default Middle