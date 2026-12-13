import { useState } from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { StoreProvider } from "./store";
import AddExpenseModal from "./components/AddExpenseModal";
import Home from "./pages/Home";
import History from "./pages/History";
import Accounts from "./pages/Accounts";
import Family from "./pages/Family";

const TEAM = ["Arnav Napit", "Nischal Neupane", "Yuwan Gansi", "Nirvik Khadka"];

export default function App() {
  const [adding, setAdding] = useState(false);

  return (
    <StoreProvider>
      <BrowserRouter>
        <header className="topbar">
          <h1>Expense Tracker</h1>
          <nav aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/history">History</NavLink>
            <NavLink to="/accounts">Accounts</NavLink>
            <NavLink to="/family">Family</NavLink>
          </nav>
          <button type="button" onClick={() => setAdding(true)}>+ Add expense</button>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/family" element={<Family />} />
          </Routes>
        </main>

        <footer>
          <p>Project class, BSc CSIT, 1st semester</p>
          <p>Made by {TEAM.join(", ")}</p>
        </footer>

        <AddExpenseModal open={adding} onClose={() => setAdding(false)} />
      </BrowserRouter>
    </StoreProvider>
  );
}
