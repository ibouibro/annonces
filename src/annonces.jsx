import "bootstrap/dist/css/bootstrap.min.css";
import "./Annonces.css"; // <-- Pour le CSS perso du hover (on le crée juste après)
import { Link } from "react-router-dom";
const App = () => {
  const annoncess = [
    {
      id: 1,
      titre: "Appartement 3 pièces",
      description: "Superbe appartement au centre-ville, proche des commodités.",
      prix: "250 000 €",
      superficie: "80m²",
      image: "hik.jpeg",
      statut: "Nouveau"
    },
    {
      id: 2,
      titre: "Maison de campagne",
      description: "Charmante maison à la campagne avec grand jardin.",
      prix: "320 000 €",
      superficie: "150m²",
      image: "hik.jpeg",
      statut: "À vendre"
    },
    {
      id: 3,
      titre: "Studio rénové",
      description: "Studio moderne, idéal pour étudiant.",
      prix: "120 000 €",
      superficie: "30m²",
      image: "hik.jpeg",
      statut: "Nouveau"
    },
    {
      id: 4,
      titre: "Villa avec piscine",
      description: "Villa haut de gamme avec piscine privée.",
      prix: "850 000 €",
      superficie: "250m²",
      image: "hik.jpeg",
      statut: "Vendu"
    }
  ];

  return (
    <>
    <div className="container-fluid">
      <div className="row">
        {annoncess.map((annonce) => (
          <div key={annonce.id} className="col-12 col-md-6 col-lg-4">
            <div className="card annonce-card h-100 shadow-sm border-0">
              <div className="position-relative">
                <img
                  src={annonce.image}
                  alt={annonce.titre}
                  className="card-img-top"
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <span className="badge bg-primary position-absolute top-0 start-0 m-2">
                  {annonce.statut}
                </span>
                <span className="badge bg-success position-absolute top-0 end-0 m-2">
                  {annonce.prix}
                </span>
              </div>
              <div className="card-body">
                <h5 className="card-title">{annonce.titre}</h5>
                <p className="card-text"> {annonce.description}</p>
                <p className="card-text">
                  <strong>Superficie :</strong> {annonce.superficie}
                </p>
                <Link to="/detailAnnonce" className="btn btn-outline-primary w-100">
                  Voir l'annonce
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    <div class="container-fluid">
  <div class="row g-4">
    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100">
        <img src="hik.jpeg" class="card-img-top" alt="Image 1"/>
        <div class="card-body">
          <h5 class="card-title">Titre 1</h5>
          <p class="card-text text-muted">17 Septembre 2025</p>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100">
        <img src="hik.jpeg" class="card-img-top" alt="Image 2"/>
        <div class="card-body">
          <h5 class="card-title">Titre 2</h5>
          <p class="card-text text-muted">18 Septembre 2025</p>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100">
        <img src="hik.jpeg" class="card-img-top" alt="Image 3"/>
        <div class="card-body">
          <h5 class="card-title">Titre 3</h5>
          <p class="card-text text-muted">19 Septembre 2025</p>
        </div>
      </div>
    </div>

    
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card h-100">
        <img src="hik.jpeg" class="card-img-top" alt="Image 4"/>
        <div class="card-body">
          <h5 class="card-title">Titre 4</h5>
          <p class="card-text text-muted">20 Septembre 2025</p>
        </div>
      </div>
    </div>

    
  </div>
</div>
    </>

  );
};

export default App;
