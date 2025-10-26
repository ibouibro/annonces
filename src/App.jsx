import "bootstrap/dist/css/bootstrap.min.css";
import "./Annonces.css"; // <-- Pour le CSS perso du hover (on le crée juste après)
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Annonces from './annonces'
import AnnonceDetail from './detailAnnonce'

const App = () => {
 
  return (
   
    <Router>
      <Routes>
        <Route path="/" element={<Annonces />} />
        <Route path="/annonces" element={<Annonces />} />
        <Route path="/detailAnnonce" element={<AnnonceDetail />} />
      </Routes>
    </Router>
    

  );
};

export default App;
