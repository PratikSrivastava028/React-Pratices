import React, { useState } from "react";
const App = () => {
  const [first, setFirst] = useState("");
  const [detail, setDetail] = useState("");
  const [task, setTask] = useState([]);

  const submitHandler = (e) => {
    e.preventDefault();
    setFirst("");
    setDetail("");

    const copyTask = [...task];
    copyTask.push({ first, detail });
    setTask(copyTask);
    console.log(task);
  };
  
const deleteNotes = (idx) =>{
const dltTask  = [...task]
dltTask.splice(idx,1);
setTask(dltTask)
}



  return (
    <div className="p-10 lg:flex w-full h-screen">
      <div className="w-1/2">
        <h1 className="font-bold text-3xl mb-4">Add Notes</h1>
        <form
          className=" lg:w-full  flex flex-col gap-3"
          onSubmit={(e) => {
            submitHandler(e);
          }}
        >
          {/* first input */}
          <input
            type="text"
            placeholder="Enter your notes"
            className="p-4  w-2/3 rounded border-2 border-gray-600
outline-none"
            value={first}
            onChange={(e) => {
              setFirst(e.target.value);
            }}
          />

          {/* Second input */}
          <input
            type="text"
            placeholder="Enter details"
            className="h-20 p-5 pt-0 w-2/3 rounded border-2  border-gray-600 
outline-none"
            value={detail}
            onChange={(e) => {
              setDetail(e.target.value);
            }}
          />
          <button className="p-4 w-2/3 bg-yellow-500 rounded text-xl cursor-pointer ">
            Add Notes
          </button>
        </form>
      </div>
      <div className="lg:w-1/2">
        <h1 className="text-2xl font-bold font-serif">Recent notes</h1>
        <div className=" flex flex-wrap  gap-4 mt-4">
          {task.map((elem, idx) => {
            return (
              <div
                className=" h-65 w-55 rounded-2xl px-6 py-9 bg-[url('https://imgs.search.brave.com/Sy8UrNAAls611Pvu8Qi3_FVBoZyXVIsAj5GPLUEsNik/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMzcv/MTUyLzY3Ny9zbWFs/bC9zdGlja3ktbm90/ZS1wYXBlci1iYWNr/Z3JvdW5kLWZyZWUt/cG5nLnBuZw')] flex justify-between flex-col"
                key={idx}
              >
                <div>
                  <h4 className="leading-tight text-2xl font-bold ">
                    {elem.first}
                  </h4>
                  <p className="mt-2 text-gray-700 text-xl font-semibold">
                    {elem.detail}
                  </p>
                  
                </div>
                <button className="bg-red-500 py-2 w-30 font-semibold rounded cursor-pointer  " onClick={()=>{
deleteNotes(idx)
                }
                }>Delete Notes</button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default App;
