import React, { useState} from "react";

function TodoList() {

    //useState hook variable
    const [tasks, setTasks] = useState(["Create a Todo",]);
    const [newTask, seNewTask] = useState("");

    //to handle input values
    function handleInputChange(event){
        seNewTask(event.target.value)

    }

    //To add a new task
    function addTask(){
        if(newTask.trim() !== ""){
            setTasks(t => [...tasks, newTask]);
            seNewTask("");
        }
    }

    //to delete task
    //uses index of the list item to delete
    function deleteTask(index){
        //i is equal to index
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks);
    }

    //to move task up. to add priority
    function moveTaskUp(index){
        if(index > 0){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    //Move task down
    function moveTaskDown(index){
        if(index < tasks.length -1){
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }

    }

    return(<div className="to-do-list">
        <h1>To do List</h1>

        <div>
            <input type="text" placeholder="Enter a task" value={newTask} onChange={handleInputChange}/>
            <button className="add-button" onClick={addTask}>Add</button>
        </div>

        <ol>
            {tasks.map((task, index) =>
                <li key={index}>
                    <span className="text">{task}</span>
                    <button className="delete-button" onClick={() => deleteTask(index)}>❌</button>
                    <button className="move-button" onClick={() => moveTaskUp(index)}>⬆️</button>
                    <button className="move-button" onClick={() => moveTaskDown(index)}>⬇️</button>
                </li>
            )}
        </ol>
    </div>)
}

export default TodoList