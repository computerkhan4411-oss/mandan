import { BrowserRouter,  Routes, Route } from "react-router-dom";
import Attendence from "./pages/attendence";
const App = () => {
 

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Attendence />} />
      </Routes>
    </BrowserRouter>
    
  )
}

export default App