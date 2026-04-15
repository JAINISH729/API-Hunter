import React from "react";
import ApiForm from "./components/ApiForm";
import ApiResult from "./components/ApiResult";
import "./App.css";

function App() {
  return (
    <div className="page">
      <ApiForm />
      <ApiResult />
    </div>
  );
}

export default App;