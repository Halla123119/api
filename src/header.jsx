


function Header({count}){
 
    return<div className="relative">
     <div className="bg-purple-950 text-white text-5xl fixed top-0  flex w-full justify-between  px-10 py-8 items-center">
    <h1 className="sm:text-4xl text-[27px] font-bold ">JM9</h1>
    <div >
      <ul className=" sm:flex gap-10 text-4xl font-extralight hidden ">
      <li><span className="text-gray-300">Home</span></li>
      <li>About Us</li>
      <li>Contact</li>
    </ul>
    </div>


    <div className="flex gap-5">
      <i  class="fa-solid fa-cart-shopping relative pt-4 sm:text-[30px]"><span className=" absolute -top-3 left-7 text-[23px]">{count}</span></i>
    </div>


    

   </div>

   

    </div>
}

export default Header