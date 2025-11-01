import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import axios from "axios";

function App() {
    const [todos, setTodos] = useState([]);
    useEffect(() => {
        axios
            .get("https://jsonplaceholder.typicode.com/todos")
            .then((reponse) => {
                console.log("api call success");
                setTodos(reponse.data);
            })
            .catch((error) => {
                console.log("api call failed");
                console.log(error);
            })
            .finally(() => {
                console.log("api call completed");
            })
    }, []);

    return (
        <div>
            <h1>Api Call using Axios</h1>
            {todos.length > 0 &&
                todos.map((todo, index) => (
                    <p key={todo.id}>
                        {index + 1} . {todo.title}
                    </p>
                ))}
        </div>
    );
}

export default App;
