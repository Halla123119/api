import axios from "axios"
import { useEffect } from "react"
import { useState } from "react"

function App(){

const [Data,setData]=useState([])
console.log(Data)
const HandleReadData =()=>{
  axios.get("https://jsonplaceholder.typicode.com/posts").then((Response) =>{
    setData(Response.data)
  })
}

useEffect(()=>{
  HandleReadData()
},[])
  return <div >
    {/* <button onClick={HandleReadData}>Click</button> */}
    <table className="mt-10 ">
      <thead>
        <tr className="bg-purple-950 text-white text-3xl font-semibold text-center">
          <td className="py-3 px-12">userId</td>
          <td className="py-3 px-12">id</td>
          <td className="py-3 px-12">title</td>
          <td className="py-3 px-12">body</td>
        </tr>
      </thead>
    {
      Data.map((item)=>{
        return <tbody>
        <tr>
          <td className="px-12 text-center border-l-2 border-r-2 border-black border-b-2 text-2xl ">{item.userId}</td>
          <td className="px-12 text-center border-l-2 border-r-2 border-black border-b-2 text-2xl ">{item.id}</td>
          <td className="px-12 text-center border-l-2 border-r-2 border-black border-b-2 text-2xl font-extralight ">{item.title}</td>
          <td className="px-12 text-center border-l-2 border-r-2 border-black border-b-2 text-2xl font-extralight ">{item.body}</td>
        </tr>
      </tbody>
      })
    }
      
    </table>
  </div>
}


export default App