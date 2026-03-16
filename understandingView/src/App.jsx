import { useState } from "react"
const App = () => {

const [username, setUsername ] = useState("Alpha")

const changeName = () => {
  setUsername("Proxy")
  console.log(username);
};
return (
    <div>
      <h2>{username}</h2>
    <button onClick={changeName}>Change Name</button>
    </div>
  )
}

export default App
