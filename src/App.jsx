import { useState } from "react";
import "./App.css";

import BoardPage from "./pages/board_page/BoardPage";
import Header from "./components/header/Header";
import { Routes, Route } from "react-router-dom";
import NoteFound from "./pages/not_found/NoteFound";
import ChallengePage from "./pages/defi_page/ChallengePage";
import BadgePage from "./pages/badge_page/BadgePage";
import useApi from "./hooks/useApi";

function App() {
  const { data: users } = useApi("http://localhost3001/users");

  const userActuel = users.find((u) => u.id === usersId);

  const [usersId, setUsersId] = useState("");

  return (
    <>
      <a href="#contenu" className="skip-link">
        Aller au contenu
      </a>
      <Header
        users={users}
        usersId={usersId}
        userActuel={userActuel}
        onChangeUser={setUsersId}
      />
      <div id="contenue">
        <Routes>
          <Route path="*" element={<NoteFound />} />
          <Route path="/" element={<BoardPage />} />
          <Route path="/defis" element={<ChallengePage />} />
          <Route path="/badges" element={<BadgePage />} />
        </Routes>
      </div>
    </>
  );
}

export default App;
