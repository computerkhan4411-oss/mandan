import { BrowserRouter, Routes, Route } from "react-router-dom";
<<<<<<< HEAD
import Attendence from "./pages/attendence";
import Registration from "./pages/Registration";
import Offercreatepage from "./pages/offercreatepage";
import Allofferpage from "./pages/allofferpage";
import Offerupdatepage from "./pages/Offerupdatepage";
import Login from "./pages/login";
=======
>>>>>>> 8f7b59b0c1c91296d068f7362681e4d02be1fbd0

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Registration />} />
<<<<<<< HEAD
        <Route path="/login" element={<Login />} />
        <Route path="/offercreatepage" element={<Offercreatepage />} />
        <Route path="/allofferpage" element={<Allofferpage />} />
        <Route path="/offerupdatepage/:id" element={<Offerupdatepage />} />
        <Route path="/attendence" element={<Attendence />} />
=======
>>>>>>> 8f7b59b0c1c91296d068f7362681e4d02be1fbd0
      </Routes>
    </BrowserRouter>
  );
};

<<<<<<< HEAD
export default App;
=======
export default App;
>>>>>>> 8f7b59b0c1c91296d068f7362681e4d02be1fbd0
