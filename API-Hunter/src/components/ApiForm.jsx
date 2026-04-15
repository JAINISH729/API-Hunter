import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { fetchData, axiosData } from "../features/apislice";

const ApiForm = () => {
  const [url, setUrl] = useState("");
  const [method, setMethod] = useState("GET");

  const dispatch = useDispatch();

  return (
    <div className="card">
      <h2>API Hunter</h2>

      <input
        type="text"
        placeholder="Enter API URL"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <select
        value={method}
        onChange={(e) => setMethod(e.target.value)}
      >
        <option>GET</option>
        <option>POST</option>
      </select>

      <button onClick={() => dispatch(fetchData({ url, method }))}>
        Fetch API
      </button>

      <button onClick={() => dispatch(axiosData({ url, method }))}>
        Axios API
      </button>
    </div>
  );
};

export default ApiForm;