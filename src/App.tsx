import "./App.css";

const App = () => {
  const apiUrl = import.meta.env.PUBLIC_API_URL;
  const env = import.meta.env.PUBLIC_ENV;

  return (
    <div className="content">
      <h1>Rsbuild with React</h1>
      <p>Start building amazing things with Rsbuild.</p>
      <p>API URL: {apiUrl}</p>
      <p>Environment: {env}</p>
    </div>
  );
};

export default App;
