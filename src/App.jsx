
// // // // import ShoppingCart from "./ShoppingCart";

// // // // function App() {
// // // //   return <ShoppingCart />;
// // // // }

// // // // export default App;

// // // import { useEffect, useState } from "react";

// // // function App () {

// // //   const [title, setTitle] = useState("Hello, Reat")
// // //   const [name, setName] = useState("Tiyaar")


// // //   useEffect (()=> {

// // //       document.title = title;

// // //       console.log({title})


// // //   },[title])

// // //   return (

// // //     <div>

// // //       <h1>Change the document title</h1>

// // //       <input type="text"
// // //       value={name} 
// // //       onChange={(e)=>setName(e.target.value)}/>

// // //       <input type="text" 
// // //       value = {title}
// // //       onChange={(e)=> setTitle(e.target.value)}  />

// // //     </div>
// // //   )


// // // }

// // // export default App;

// // import {   useEffect, useState } from "react";

// // function App () {


// //   const [name, setName] = useState("");
// //   const [greet, setGreet] = useState("Hello")


// //   useEffect (()=> {

// //     if(!name) {
// //           document.title = "Welcome!"

// //     }else {
// //       document.title = `${greet},${name}`
// //     }

// //   },[greet,name]) 





// //   return (

// //     <div>
// //       <h1>Enter Your Name:</h1>
// //       <input type="text"
// //       value={name}
// //       onChange={(e)=> setName(e.target.value)}

// //        />

// //          <h1>Choose a Greeting:</h1>

// //          <input type="text" 
// //          value={greet}
// //          onChange={(e)=>setGreet(e.target.value)}


// //           />
// //     </div>



// //   )
// // }

// // export default App;


// import { useState, useEffect } from "react"


// const App = () => {

//   const [width, setWidth] = useState(window.innerWidth)

//   useEffect(()=> {

//     const handleResize = () => setWidth(window.innerWidth)

//     window.addEventListener("resize", handleResize);

//     return () => {

//       window.removeEventListener("resize", handleResize)


//     }
//   },[])

//   return (

//     <p>Window width: {width}px</p>
//   )






// }

// export default App;



import { useEffect, useState } from "react";

const App = () => {

  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {

    const handleMouse = (e) => {
      setMouse({
        x: e.clientX,
        y: e.clientY
      });


    }

    window.addEventListener('mousemove', handleMouse);

    return () => {
      window.removeEventListener("mousemove", handleMouse);
    };

  })



  return (

    <div>
      <p>Mouse X:{mouse.x}</p>
      <p>Mouse Y: {mouse.y}</p>
    </div>


  )


}


export default App;