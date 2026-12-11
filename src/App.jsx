
// // import ShoppingCart from "./ShoppingCart";

// // function App() {
// //   return <ShoppingCart />;
// // }

// // export default App;

// import { useEffect, useState } from "react";

// function App () {

//   const [title, setTitle] = useState("Hello, Reat")
//   const [name, setName] = useState("Tiyaar")


//   useEffect (()=> {

//       document.title = title;

//       console.log({title})


//   },[title])

//   return (

//     <div>

//       <h1>Change the document title</h1>

//       <input type="text"
//       value={name} 
//       onChange={(e)=>setName(e.target.value)}/>
      
//       <input type="text" 
//       value = {title}
//       onChange={(e)=> setTitle(e.target.value)}  />

//     </div>
//   )


// }

// export default App;

import {   useEffect, useState } from "react";

function App () {


  const [name, setName] = useState("");
  const [greet, setGreet] = useState("Hello")


  useEffect (()=> {

    if(!name) {
          document.title = "Welcome!"

    }else {
      document.title = `${greet},${name}`
    }

  },[greet,name]) 





  return (

    <div>
      <h1>Enter Your Name:</h1>
      <input type="text"
      value={name}
      onChange={(e)=> setName(e.target.value)}

       />

         <h1>Choose a Greeting:</h1>

         <input type="text" 
         value={greet}
         onChange={(e)=>setGreet(e.target.value)}


          />
    </div>

    
    
  )
}

export default App;