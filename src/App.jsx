import { BrowserRouter, Routes, Route } from "react-router-dom";
import Attendence from "./pages/attendence";
import Registration from "./pages/Registration";
import Offercreatepage from "./pages/offercreatepage";
import Allofferpage from "./pages/allofferpage";
import Offerupdatepage from "./pages/Offerupdatepage";
import Login from "./pages/login";

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Registration />} />
        <Route path="/login" element={<Login />} />
        <Route path="/offercreatepage" element={<Offercreatepage />} />
        <Route path="/allofferpage" element={<Allofferpage />} />
        <Route path="/offerupdatepage/:id" element={<Offerupdatepage />} />
        <Route path="/attendence" element={<Attendence />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;