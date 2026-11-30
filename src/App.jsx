// // import { useState } from "react";

// // function App () {

// //   const [items, setItems] = useState(['Apple', 'Banana']);

// //   const addOrange =()=>{
// //     setItems([...items, "Orange"])
// //   }

// //   return (
// //     <>

// //     <div>

// //     <ul> {

// //       items.map(item =>(

// //         <li>{item}</li>

// //       ))

// //     }

// // <button onClick={addOrange}>Add Orange</button>
// //     </ul>

// //     </div>

// //     </>
// //   )
// // }

// // export default App;

// import TodoList from "./TodoList";

// function App() {

//   return (

//     <>

//       <TodoList />

//     </>
//   )
// }

// export default App;

import ShoppingCart from "./ShoppingCart";


function App () {

  return <ShoppingCart/>
}

export default App;