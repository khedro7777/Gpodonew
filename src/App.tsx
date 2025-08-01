import { BrowserRouter as Router, Route, Routes } from "react-router-dom"
import About from "@/pages/About"
import Privacy from "@/pages/Privacy"
import Terms from "@/pages/Terms"
import UserGuide from "@/pages/UserGuide"

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/about" element={<About />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/user-guide" element={<UserGuide />} />
        {/* rest of code here */}
      </Routes>
    </Router>
  )
}

export default App
