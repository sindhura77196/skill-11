import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import Dashboard from "./Dashboard";
import LocalUserList from "./LocalUserList";
import UserList from "./UserList";
import FakePostList from "./FakePostList";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/local-users" element={<LocalUserList />} />
        <Route path="/users-api" element={<UserList />} />
        <Route path="/fake-posts" element={<FakePostList />} />
      </Routes>
    </Router>
  );
}

export default App;