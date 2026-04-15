import React from "react";
import { useSelector } from "react-redux";

const ApiResult = () => {
  const api = useSelector((state) => state.api);

  return (
    <div className="card">
      <h3>Response</h3>

      <p><b>URL:</b> {api.url}</p>
      <p><b>Method:</b> {api.method}</p>

      {api.loading && <p>Loading...</p>}

      {api.error && <p style={{ color: "red" }}>{api.error}</p>}

      {api.status && <p>Status: {api.status}</p>}

      {api.data && (
        <pre>
          {JSON.stringify(api.data, null, 2)}
        </pre>
      )}
    </div>
  );
};

export default ApiResult;