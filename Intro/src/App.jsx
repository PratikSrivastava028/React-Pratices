import { Fragment } from "react"

const App = () => {

 const btn1 = () =>{
    alert("Button Clickedd")
  }
const btn2 = (msg) =>{
alert(msg);
}

  return (
    <>
    <div>Hii</div>
    <div>World</div>
      <button onClick={btn1}>Click Me</button>
       <button onClick = {()=>
btn2("Hello World")}>Submit</button>
    </>
  
  );
};

export default App;
