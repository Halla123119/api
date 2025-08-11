import axios from "axios"
import { useEffect, useState } from "react"

function Box({onAdd}){


  const [Data,setData] = useState([])
console.log(Data)
  const handleReadData=()=>{
    axios.get('https://fakestoreapi.com/products').then((Response)=>{
      setData(Response.data)
    })
  }

  useEffect(()=>{
    handleReadData()
  },[])
    return<>


    <div>

      {
        Data.map((item)=>{
          return  <div className="bg-slate-100 border-2 border-gray-500 sm:w-96 sm:h-[400px] w-60 h-[330px] rounded-xl sm:ml-10 ml-16 mt-5 sm:mt-0">
        <img className="sm:w-[300px] sm:h-[200px] w-[200px] h-[150px]  sm:ml-8 ml-3 mt-5" src={item.image} alt="" />

        <div className="flex justify-between px-7 mt-5 font-bold sm:text-[15px] text-[12px]">
          <h1>{item.title}</h1>
          <h1>{}item.price</h1>
        </div>
        <button onClick={onAdd} className="bg-purple-950 sm:py-2 sm:px-14 py-2 px-6 border-0 rounded-xl text-white sm:text-2xl mt-5 sm:ml-14 ml-9">Add to cart</button>
      </div>
        })
      }

      
    </div>

    </>
}

export default Box