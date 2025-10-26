import "bootstrap/dist/css/bootstrap.min.css";
 // <-- Pour le CSS perso du hover (on le crée juste après)
import Annonces from './annonces';

const  page_annonces = () => {
  
  return (
    
    
    
    
        
    
    <>
        
        <div class="content">
            
            <nav class="navbar navbar-expand-lg navbar-dark">
                <div class="container-fluid">
                    <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                        <span class="navbar-toggler-icon"></span>
                    </button>
                    <div style="display:flex;flex-direction:row;"><div style="font-size:14px;color:rgb(255, 166, 0);"><b>lo</b></div> <div style="font-size:16px;color:rgb(0, 255, 42);"><b>go</b></div></div>
                    <div class="collapse navbar-collapse" id="navbarNav">
                        <ul class="navbar-nav ms-auto">
                            <li class="nav-item"><a class="nav-link text-white" href="#"><i class="bi bi-house"></i> Accueil</a></li>
                            <li class="nav-item"><a class="nav-link text-white" href="#"><i class="bi bi-star"></i> Services</a></li>
                            <li class="nav-item"><a class="nav-link text-white" href="#"> <i class="bi bi-envelope"></i> Contact</a></li>
                            <li class="nav-item dropdown">
                                <a class="nav-link dropdown-toggle text-white" href="#" id="userMenu" role="button" data-bs-toggle="dropdown">
                                    <i class="bi bi-person-circle"></i> Profil
                                </a>
                                <ul class="dropdown-menu dropdown-menu-end">
                                    <li><a class="dropdown-item" href="#">Paramètres</a></li>
                                    
                                    <li><a class="dropdown-item text-danger" href="#"><i class="bi bi-box-arrow-right"></i> Déconnexion</a></li>
                                </ul>
                            </li>
                        </ul>
                    </div>
                </div>
            </nav>
    
            <Annonces />
            
        </div>
        
        <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"></script>
    
        </>
    
  );
};

export default page_annonces;