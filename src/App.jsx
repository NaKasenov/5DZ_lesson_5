import { CounterTask, FilteredListTask } from "./Tasks";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <CounterTask />
      <FilteredListTask />
    </div>
  );
}

export default App;
