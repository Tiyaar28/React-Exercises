
// // // // // // import ShoppingCart from "./ShoppingCart";

// // // // // // function App() {
// // // // // //   return <ShoppingCart />;
// // // // // // }

// // // // // // export default App;

// // // // // import { useEffect, useState } from "react";

// // // // // function App () {

// // // // //   const [title, setTitle] = useState("Hello, Reat")
// // // // //   const [name, setName] = useState("Tiyaar")


// // // // //   useEffect (()=> {

// // // // //       document.title = title;

// // // // //       console.log({title})


// // // // //   },[title])

// // // // //   return (

// // // // //     <div>

// // // // //       <h1>Change the document title</h1>

// // // // //       <input type="text"
// // // // //       value={name} 
// // // // //       onChange={(e)=>setName(e.target.value)}/>

// // // // //       <input type="text" 
// // // // //       value = {title}
// // // // //       onChange={(e)=> setTitle(e.target.value)}  />

// // // // //     </div>
// // // // //   )


// // // // // }

// // // // // export default App;

// // // // import {   useEffect, useState } from "react";

// // // // function App () {


// // // //   const [name, setName] = useState("");
// // // //   const [greet, setGreet] = useState("Hello")


// // // //   useEffect (()=> {

// // // //     if(!name) {
// // // //           document.title = "Welcome!"

// // // //     }else {
// // // //       document.title = `${greet},${name}`
// // // //     }

// // // //   },[greet,name]) 





// // // //   return (

// // // //     <div>
// // // //       <h1>Enter Your Name:</h1>
// // // //       <input type="text"
// // // //       value={name}
// // // //       onChange={(e)=> setName(e.target.value)}

// // // //        />

// // // //          <h1>Choose a Greeting:</h1>

// // // //          <input type="text" 
// // // //          value={greet}
// // // //          onChange={(e)=>setGreet(e.target.value)}


// // // //           />
// // // //     </div>



// // // //   )
// // // // }

// // // // export default App;


// // // import { useState, useEffect } from "react"


// // // const App = () => {

// // //   const [width, setWidth] = useState(window.innerWidth)

// // //   useEffect(()=> {

// // //     const handleResize = () => setWidth(window.innerWidth)

// // //     window.addEventListener("resize", handleResize);

// // //     return () => {

// // //       window.removeEventListener("resize", handleResize)


// // //     }
// // //   },[])

// // //   return (

// // //     <p>Window width: {width}px</p>
// // //   )






// // // }

// // // export default App;



// // import { useEffect, useState } from "react";

// // const App = () => {

// //   const [mouse, setMouse] = useState({ x: 0, y: 0 })

// //   useEffect(() => {

// //     const handleMouse = (e) => {
// //       setMouse({
// //         x: e.clientX,
// //         y: e.clientY
// //       });


// //     }

// //     window.addEventListener('mousemove', handleMouse);

// //     return () => {
// //       window.removeEventListener("mousemove", handleMouse);
// //     };

// //   })



// //   return (

// //     <div>
// //       <p>Mouse X:{mouse.x}</p>
// //       <p>Mouse Y: {mouse.y}</p>
// //     </div>


// //   )


// // }


// // export default App;


// import { useState, useEffect } from "react";

// const App =() => {

//   const [time, setTime] = useState(0);

//   const [isRunning, setIsRunning] = useState(false)

//   useEffect (()=> {

//     let timerId

//     if(isRunning) {


//        timerId = setInterval (()=>{

//       setTime((prev)=> prev + 1)

//     },1000)
//     }



//     return ()=> clearInterval(timerId)
//   },[isRunning])


//   const handleStart = () => {

//     setIsRunning(true)

//   }


//   const handleStop = () => {

//     setIsRunning(false)
//   } 


//   const handleReset = () => {

//     setIsRunning(false);

//     setTime(0)





//   }



//   return (

//     <div>
//       <h2>Stopwatch {time} seconds</h2>
//       <button disabled={isRunning} onClick={handleStart}>Start</button>
//       <button disabled={!isRunning} onClick={handleStop}>Stop</button>
//       <button onClick={handleReset}>Reset</button>
//     </div>
//   )
// }


// export default App;


import { useState, useEffect } from "react"



const Countdown = () => {
  const [initialTime, setInitialTime] = useState("30");
  const [timeLeft, setTimeLeft] = useState(30);
  const [isRunning, setIsRunning] = useState(false); 

  useEffect (()=> {

    let timeId

    if(isRunning && timeLeft > 0){
         timeId = setInterval(()=>{
      setTimeLeft((prev)=> prev - 1)
    },1000)
    }

    return ()=>{

      clearInterval(timeId)

    }

 
  },[isRunning,timeLeft])

 

  const handleStart = ()=> {
    if(timeLeft > 0) {
      setIsRunning(true)
    }
  }

  const handleStop = () => {

    setIsRunning(false)
  }

    const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(initialTime);
  };

   const handleInput = (e) => {

    const value = Number(e.target.value)
    setInitialTime(value)
    setTimeLeft(value)
    setIsRunning(true)
  }
  



  return (
    <div>
      <h1>Countdown Timer</h1>

      <label>Set Time (seconds): </label>

      <input type="number"
      value={initialTime} 
      onChange={handleInput}/>
    

       <p>Time Left: {timeLeft} seconds</p>
       <button disabled={isRunning} onClick={handleStart}>Start</button>
       <button disabled={!isRunning} onClick={handleStop}>Stop</button>
       <button onClick={handleReset}>Reset</button>

    </div>
  )



}


export default Countdown;