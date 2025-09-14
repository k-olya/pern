import { useState, useEffect } from "react";

interface ConnectionData {
  connected: boolean,
  error: string
}

const Data = () => {
  const [data, setData] = useState<ConnectionData>();
  useEffect(() => {
    fetch(import.meta.env.VITE_NODE_BACKEND_URL).then(res => res.json()).then(x => setData(x)).catch(e => setData({connected: false, error: e.message}));
  }, []);

  return <div>Postgres connection status: <code className={(data?.connected ? "bg-green-500" : "bg-red-400") + " monospace text-white rounded-sm p-1"}>{JSON.stringify(data)}</code></div>;
}

export const Hello = () => <div>
  <h1>Hello World!</h1>
  <div>Backend api url: <code className="monospace text-gray-200 bg-gray-600 rounded-sm p-1">{import.meta.env.VITE_NODE_BACKEND_URL}</code></div>
  <Data />
</div>
