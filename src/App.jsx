

import { useState } from "react";
function App() {
  const [name, setName] = useState("shalini");
  function fun()
  {
      if (name == "shalini") {
        setName("shalu");
      }
      else {
        setName("shalini");
    }
  }

  return (
    <div>
      <h1>{name}</h1>
     
      <button onClick={fun}>change name</button>
    </div>
  )

  
}

export default App
