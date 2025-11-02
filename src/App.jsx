import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import axios from "axios";

function App() {
    const [postData, setPostData] = useState({
        title: "",
        body: "",
        userId: 0,
    });

    const handleChange = (e) => {
        setPostData({ ...postData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        axios
            .post("https://jsonplaceholder.typicode.com/posts", postData)
            .then((res) => console.log(res))
            .catch((err) => console.log(err));
    };
    return (
        <div className="bg-slate-900 w-vh h-dvh text-white p-10">
            <h1 className="text-3xl font-bold mb-10">POST Req using Axios</h1>
            <form className="flex flex-col gap-4 w-1/2 " onSubmit={handleSubmit}>
                <input type="text" placeholder="title" className="border p-1 rounded " name="title" onChange={handleChange} />
                <input type="text" placeholder="body" className="border p-1 rounded " name="body" onChange={handleChange} />
                <input type="number" placeholder="UserId" className="border p-1 rounded " name="userId" onChange={handleChange} />
                <button type="submit" className="p-2 bg-green-600 rounded-3xl">
                    Submit
                </button>
            </form>
        </div>
    );
}

export default App;
