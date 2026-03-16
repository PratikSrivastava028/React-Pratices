import { useState } from 'react'
const App = () => {

const [value, setValue] = useState(0)


   function increaseValue(){
    setValue(value+1)
   }

    function decreaseValue(){
   if(value>0){
     setValue(value-1)
   }
  else{
    alert("Value can't negative")
  }
   }

    function jumpValue5(){
    setValue(value+5)
   }

  return (
    <div>
     <h1>{value}</h1>
      <button onClick={increaseValue}>Value increase</button>
       <button onClick={decreaseValue}>Value decrease</button>
        <button onClick={jumpValue5}>Value increase by 5</button>
    </div>
  )
}

export default App
