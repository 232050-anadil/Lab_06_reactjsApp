import "./App.css";
import Counter from "./components/Counter";
import UserForm from "./components/UserForm";
import Actions from "./components/Actions";

function App() {
  return (
    <div className="app-container">
      <Counter />
      <UserForm />
      <Actions />
    </div>
  );
}

export default App;