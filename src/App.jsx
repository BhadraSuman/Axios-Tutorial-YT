import { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import axios from "axios";

function App() {
    const [postData, setPostData] = useState({
        name: "",
    });
    const [image, setImage] = useState(null);

    const handleChange = (e) => {
        setPostData({ ...postData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const payload = new FormData();

        if (!image) alert("Please select an image");

        payload.append("name", postData.name);
        payload.append("image", image);

        axios
            .post("http://localhost:3500/api/demo/upload", payload)
            .then((res) => console.log(res))
            .catch((err) => console.log(err));
    };

    console.log(image);
    return (
        <div className="bg-slate-900 w-vh h-dvh text-white p-10">
            <h1 className="text-3xl font-bold mb-10">
                POST Req using Axios, <br /> Send Files using FormData 😁
            </h1>
            <form className="flex flex-col gap-4 w-1/2 " onSubmit={handleSubmit}>
                <input type="text" placeholder="name" className="border p-1 rounded " name="name" onChange={handleChange} />
                {/* <input type="text" placeholder="body" className="border p-1 rounded " name="body" onChange={handleChange} />
                <input type="number" placeholder="UserId" className="border p-1 rounded " name="userId" onChange={handleChange} /> */}
                <input type="file" onChange={(e) => setImage(e.target.files[0])} />
                <button type="submit" className="p-2 bg-green-600 rounded-3xl">
                    Submit
                </button>
            </form>
        </div>
    );
}

export default App;
