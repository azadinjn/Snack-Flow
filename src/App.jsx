import snackConfig from "./config/snack.config";

function App() {
  return (
    <main>
      <h1>{snackConfig.identity.name}</h1>
      <p>{snackConfig.identity.description}</p>
    </main>
  );
}

export default App;