//useState explanation chatgpt link
//https://chatgpt.com/share/6894ffc1-5900-8001-a495-9804c5c019cb


// const App = () => {
//    let a = 0;
//   const handlePlus = () => {
//     a = a + 1;
//     console.log("button clicked, incriment Value:", a);
//   };

//   return (
//     <>
//       <p>{a}</p>
//       <button onClick={handlePlus}>Plus</button>
//     </>
//   );
// };
// export default App;


///////////////////////////////////////////////////////////

import { useState } from "react";
const App = () => {

  const [counter, setCounter] = useState(0);
  console.log("App runs, counter:", counter);
  const handlePlus = () => {
    //const newVal = counter + 1;
    //setCounter(newVal);
    //console.log("the newVal is", newVal);
    setCounter(counter + 1);
    console.log("button clicked, after incriment counter:", counter);
  };

  return (
    <>
    
      <p>{counter}</p>
      <button onClick={handlePlus}>Plus</button>
    </>
  );
};
export default App;

/////////////////////////////////////////////////////////////////


