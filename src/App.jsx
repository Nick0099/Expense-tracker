import { useState } from "react";
import { BrowserRouter, NavLink, Route, Routes } from "react-router-dom";
import { AuthProvider, useAuth } from "./auth";
import { StoreProvider } from "./store";
import AddExpenseModal from "./components/AddExpenseModal";
import Login from "./pages/Login";
import Home from "./pages/Home";
import History from "./pages/History";
import Accounts from "./pages/Accounts";
import Family from "./pages/Family";

const TEAM = ["Arnav Napit", "Nischal Neupane", "Yuwan Gansi", "Nirvik Khadka"];

function Footer() {
  return (
    <footer>
      <p>Project class, BSc CSIT, 1st semester</p>
      <p>Made by {TEAM.join(", ")}</p>
    </footer>
  );
}

function Shell() {
  const { user, logout } = useAuth();
  const [adding, setAdding] = useState(false);

  if (!user) {
    return (
      <>
        <Login />
        <Footer />
      </>
    );
  }

  // key={user} gives every user their own fresh copy of the data
  return (
    <StoreProvider key={user} username={user}>
      <BrowserRouter>
        <header className="topbar">
          <h1>Expense Tracker</h1>
          <nav aria-label="Main">
            <NavLink to="/" end>Home</NavLink>
            <NavLink to="/history">History</NavLink>
            <NavLink to="/accounts">Accounts</NavLink>
            <NavLink to="/family">Family</NavLink>
          </nav>
          <span className="user">Signed in as <strong>{user}</strong></span>
          <button type="button" onClick={() => setAdding(true)}>+ Add expense</button>
          <button type="button" className="secondary" onClick={logout}>Log out</button>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/history" element={<History />} />
            <Route path="/accounts" element={<Accounts />} />
            <Route path="/family" element={<Family />} />
          </Routes>
        </main>

        <Footer />
        <AddExpenseModal open={adding} onClose={() => setAdding(false)} />
      </BrowserRouter>
    </StoreProvider>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <Shell />
    </AuthProvider>
  );
}
