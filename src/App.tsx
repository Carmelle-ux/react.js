import { useState } from "react";

type priority ="Urgente " | "Moyenne" | "Basse"

type Todo = {
  id:number;
  text:string;
  priority: priority
}


function App() {
  const [input, setInput] = useState<string>("")
  const [priority, setPriority] = useState<priority>("Moyenne")
  const [todos, setTodos] = useState<Todo[]>([])

  function addTodo(){
    if (input.trim() =="") {
      return;}

 const newTodo: Todo = {
  id:Date.now(),
  text:input.trim(),
  priority: priority
 }
 const newTodos = [newTodo, ...todos]
}

// create a function that returns the sum of two numbers

  return (
    <>
      <div className="flex justify-center">
        <div className="w-2/3 flex flex-col gap-4 my-15 bg-base-300 p-5 rounded-2xl">
        <div className="flex gap-4">
          <input type="text" 
          className="input w-full
          "
          value={input}
          
          placeholder="Ajouter une tâche..."
          onChange={(e) => setInput(e.target.value)}
          />
          <select name="" id=""
          className="select w-full"
          value={priority}
          onChange={(e) => setPriority(e.target.value as priority)}
          >
            <option value="Urgente">Urgente</option>
              <option value="Moyenne">Moyenne</option>
                <option value="Basse">Basse</option>
          </select>
          <button onClick={addTodo} className="btn btn-primary">Ajouter</button>
        </div>
        </div>
      </div>
    </>
  )
}

export default App
