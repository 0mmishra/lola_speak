import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LessonsPage from "./LessonsPage";
import VideoPlayer from "./VideoPlayer";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LessonsPage />} />
        <Route path="/lesson/:id" element={<VideoPlayer />} />
      </Routes>
    </Router>
  );
}

export default App;
