<script setup>
import portada2 from '@/assets/portada2.png'
</script>

<template>
  <div>
    <!-- Portada horizontal -->
    <div class="portada">
      <img :src="portada2" alt="Imagen de portada" class="portada-img" />

      <!-- Íconos de redes sociales posicionados arriba a la derecha -->
      <div class="redes-sociales">
        <a href="https://www.facebook.com/tu-pagina" target="_blank" rel="noopener">
          <i class="fab fa-facebook-f"></i>
        </a>
        <a href="https://www.instagram.com/tu-cuenta" target="_blank" rel="noopener">
          <i class="fab fa-instagram"></i>
        </a>
        <a href="https://www.youtube.com/tu-canal" target="_blank" rel="noopener">
          <i class="fab fa-youtube"></i>
        </a>
      </div>

      <!-- Texto centrado -->
      <div class="portada-texto">
        <h1>Parroquia Santa Ana</h1>
        <p>Chapeltique</p>
      </div>
    </div>

    <!-- Navbar -->
    <nav class="navbar navbar-expand-lg fondo-azul">
      <div class="container-fluid">
        <router-link class="navbar-brand text-white" to="/">P.Santa Ana</router-link>

        <button
          class="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span class="navbar-toggler-icon"></span>
        </button>

        <div class="collapse navbar-collapse" id="navbarSupportedContent">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0 text-center">
            <li class="nav-item">
              <router-link class="nav-link" to="/">Inicio</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/nosotros">Nosotros</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/mision">Iglesia en Misión</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/horarios">Horarios</router-link>
            </li>
            <li class="nav-item">
              <router-link class="nav-link" to="/servicios">Servicios</router-link>
            </li>
          </ul>

          <form class="d-flex" role="search">
            <input class="form-control me-2" type="search" placeholder="Buscar" aria-label="Buscar" />
            <button class="btn btn-outline-light" type="submit">Buscar</button>
          </form>
        </div>
      </div>
    </nav>

    <!-- Contenido principal -->
    <div class="container mt-4">
      <router-view />
    </div>
  </div>
</template>

<style scoped>
.portada {
  position: relative;
  width: 100%;
  overflow: hidden;
}

.portada-img {
  width: 100%;
  height: 100px;
  object-fit: cover;
  display: block;
}

/* Texto centrado */
.portada-texto {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  text-align: center;
  text-shadow: 1px 1px 4px rgba(0, 0, 0, 0.6);
}

.portada-texto h1 {
  font-size: 3rem;
  margin: 0;
}

.portada-texto p {
  font-size: 1.5rem;
  margin: 0;
}

/* Íconos alineados horizontalmente en la esquina superior derecha */
.redes-sociales {
  position: absolute;
  top: 10px;
  right: 15px;
  display: flex;
  flex-direction: row;
  gap: 12px;
  z-index: 10;
}

.redes-sociales a {
  color: white;
  font-size: 1.2rem;
  transition: color 0.3s ease;
}

.redes-sociales a:hover {
  color: #e4e405;
}

.nav-link {
  color: #bddff7 !important;
  font-size: x-large;
}

.nav-link:hover {
  color: #fdf90a !important;
}

.fondo-azul {
  background-color: #004d99;
}

/* Responsivo */
@media (max-width: 768px) {
  /* Ocultar formulario de búsqueda */
  form.d-flex {
    display: none !important;
  }

  .portada-img {
    height: auto;
    max-height: 200px;
  }

  .portada-texto {
    top: auto;
    bottom: 20px;
    transform: translateX(-50%);
    padding: 0 10px;
    text-align: center;
  }

  .portada-texto h1 {
    font-size: 2rem;
  }

  .portada-texto p {
    font-size: 1rem;
  }

  .redes-sociales {
    top: 5px;
    right: 10px;
    gap: 8px;
  }

  .redes-sociales a {
    font-size: 1rem;
  }

  .nav-link {
    font-size: 1rem !important;
  }

  .navbar-toggler {
    border: none;
    background: transparent;
    font-size: 1.5rem;
    color: white;
  }

  .navbar-toggler-icon {
    background-image: url("data:image/svg+xml;charset=utf8,%3Csvg viewBox='0 0 30 30' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath stroke='rgba%28255,255,255,0.7%29' stroke-width='2' d='M4 7h22M4 15h22M4 23h22'/%3E%3C/svg%3E");
  }

  .navbar-collapse {
    background-color: #004d99;
    padding: 1rem;
    border-radius: 0 0 12px 12px;
    text-align: center;
  }

  .navbar-nav {
    flex-direction: column;
    gap: 10px;
  }

  /* El formulario ya está oculto, pero si se usa en otro lugar, se adapta */
  .form-control {
    width: 100%;
    margin-bottom: 10px;
  }

  .btn {
    width: 100%;
  }
}
</style>