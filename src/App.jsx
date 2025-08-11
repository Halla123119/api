import Box from "./Box"
// import pic1 from "./images/images (17).jpeg"
// import pic2 from "./images/61KUYF3+IYL._UY1000_.jpg"
// import pic33 from "./images/oversize-shirt-navy-front.webp"
// import pic4 from "./images/Modal02-IPTC-men-1_1-02.avif"
// import pic5 from "./images/38f2e754b9d43f5d851dc24bf07fe1d9.webp"
// import pic6 from "./images/c3d1660b8b11aa2b3a3689ed81eaff7e.jpg"
import Header from "./header"
import Middle from "./middle"
import Footer from "./footer"
import { useState } from "react"



function App(){

  const [Plus,setPlus] = useState(0)
  const handletab = ()=>{
    setPlus(Plus+1)
  }

  return <>

  <Header count={Plus}/>

  <Middle/>
   
   
<div className="sm:grid sm:grid-cols-3 grid grid-cols-1  gap-10 mt-20">
    <Box onAdd={handletab} />
    <Box onAdd={handletab} />
    <Box onAdd={handletab}/>
    <Box onAdd={handletab} />
    <Box onAdd={handletab}/>
    <Box onAdd={handletab} />

  </div>   

  <Footer/> 

  </>
}

export default App