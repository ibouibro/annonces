import React, { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
const AnnonceDetail = () => {
  const statut = "nouveau"; // ou "vendu"

  useEffect(() => {
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=AIzaSyB9aDK7kY9fT0m0-cvNg2LP01mfYmtlv4o&callback=initMap`;
    script.async = true;
    window.initMap = () => {
      const location = { lat: 48.8566, lng: 2.3522 }; // Paris
      const map = new window.google.maps.Map(document.getElementById("map"), {
        center: location,
        zoom: 14,
      });
      new window.google.maps.Marker({ position: location, map });
    };
    document.body.appendChild(script);
  }, []);

  return (
    <div className="container-fluid">
      <div className="card shadow">
        <div className="card-header d-flex justify-content-between align-items-center">
          <h2 className="h5 m-0">Charmante Maison de Ville</h2>
          <span className={`badge bg-${statut === "vendu" ? "danger" : "success"}`}>
            {statut === "vendu" ? "Vendu" : "Nouveau"}
          </span>
        </div>

        <img
          src="hik.jpeg"
          alt="Maison"
          className="card-img-top"
          style={{ objectFit: "cover", height: "300px" }}
        />

        <div className="card-body">
          <h3 className="text-primary">250 000 €</h3>
          <p className="card-text">
            Située au cœur de la ville, cette maison récemment rénovée offre 3 chambres, 2 salles de
            bains, un grand séjour lumineux, ainsi qu'un jardin privatif.
          </p>

          <div className="row text-center mb-4">
            <div className="col-6 col-md-3">
              <div className="border rounded py-2">Surface : 120 m²</div>
            </div>
            <div className="col-6 col-md-3">
              <div className="border rounded py-2">Chambres : 3</div>
            </div>
            <div className="col-6 col-md-3">
              <div className="border rounded py-2">Salles de bain : 2</div>
            </div>
            <div className="col-6 col-md-3">
              <div className="border rounded py-2">Jardin : Oui</div>
            </div>
          </div>

          <div id="map" style={{ width: "100%", height: "300px" }}></div>
        </div>
      </div>
    </div>
  );
};

export default AnnonceDetail;
