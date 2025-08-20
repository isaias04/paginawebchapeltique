<script setup>
import { ref, onMounted } from 'vue'
import imagen21 from '@/assets/mr.png'
import imagen1 from '@/assets/img1.png'
import imagen2 from '@/assets/leche.png'
import imagen3 from '@/assets/macarrones.png'

onMounted(() => {
  const elementos = document.querySelectorAll('.scroll-animar')

  const mostrarElemento = (element) => {
    const rect = element.getBoundingClientRect()
    const estaVisible = rect.top < window.innerHeight && rect.bottom > 0
    if (estaVisible) {
      element.classList.add('visible')
    }
  }

  const manejarScroll = () => {
    elementos.forEach(el => mostrarElemento(el))
  }

  window.addEventListener('scroll', manejarScroll)
  manejarScroll()
})
//Tarjetas para activdades pastorales 
const tarjetas = ref([
  {
    imagen: imagen1,
    titulo: 'Servicio Comunitario',
    subtitulo: 'Ayudando a quienes más lo necesitan',
    descripcion: 'Únete a nuestras jornadas de apoyo en barrios vulnerables.',
    fecha: '19 agosto 2025'
  },
  {
    imagen: imagen2,
    titulo: 'Grupo de Oración',
    subtitulo: 'Encuentros semanales',
    descripcion: 'Conecta con otros creyentes y fortalece tu fe.',
    fecha: '20 agosto 2025'
  },
  {
    imagen: imagen3,
    titulo: 'Estudio Bíblico',
    subtitulo: 'Aprende y comparte',
    descripcion: 'Sesiones interactivas cada jueves por la noche.',
    fecha: '22 agosto 2025'
  }
])

//Tarjetas para actividades economicas 
const tarjetasInferiores = ref([
  {
    imagen: imagen2,
    titulo: 'Catequesis Familiar',
    subtitulo: 'Formación para padres e hijos',
    fecha: '25 agosto 2025'
  },
  {
    imagen: imagen1,
    titulo: 'Grupo Juvenil',
    subtitulo: 'Encuentros cada sábado',
    fecha: '26 agosto 2025'
  },
  {
    imagen: imagen3,
    titulo: 'Visitas a enfermos',
    subtitulo: 'Acompañamiento espiritual',
    fecha: '27 agosto 2025'
  }
])
</script>

<template>
  <section class="inicio">
    <div class="inicio-contenedor">
      <!-- Columna izquierda: imagen con texto superpuesto abajo -->
      <div class="columna-izquierda">
        <div class="imagen-con-texto">
          <img :src="imagen21" alt="Imagen inspiradora" class="imagen-fondo" />
          <div class="contenido-superpuesto scroll-animar">
            <h1 class="titulo">Transforma tu fe en acción</h1>
            <h2 class="subtitulo">Un lugar para crecer, servir y compartir</h2>
            <p class="descripcion">
              En nuestra comunidad, cada paso que das está acompañado por esperanza, propósito y amor
            </p>
            <router-link to="/nosotros" class="boton-accion">Conócenos</router-link>
          </div>
        </div>
      </div>

      <!-- Columna derecha: tarjetas -->
       
      <div class="tarjetas-laterales">
        <h3 class="actividad-pastoral">actividades pastorales</h3>
        <div class="tarjeta scroll-animar" v-for="(item, index) in tarjetas" :key="index">
          <img :src="item.imagen" alt="Imagen de tarjeta" class="tarjeta-img" />
          <div class="tarjeta-contenido">
            <h3 class="tarjeta-titulo">{{ item.titulo }}</h3>
            <h4 class="tarjeta-subtitulo">{{ item.subtitulo }}</h4>
            <p class="tarjeta-descripcion">{{ item.descripcion }}</p>
            <p class="tarjeta-fecha">{{ item.fecha }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>

  <section class="seccion-inferior">
  <h3 class="titulo-inferior">Actividades economicas</h3>
  <div class="tarjetas-inferiores">
    <div class="tarjeta-inferior scroll-animar" v-for="(item, index) in tarjetasInferiores" :key="index">
      <img :src="item.imagen" alt="Imagen de tarjeta" class="tarjeta-img" />
      <h4 class="inferior-titulo">{{ item.titulo }}</h4>
      <h5 class="inferior-subtitulo">{{ item.subtitulo }}</h5>
      <p class="inferior-fecha">{{ item.fecha }}</p>
    </div>
  </div>
</section>
</template>

<style scoped>

.inicio {
  background-color: #dbdada;
  padding: 60px 20px;
}

.inicio-contenedor {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  max-width: 1200px;
  margin: 0 auto;
  gap: 30px;
}

/* Columna izquierda */
.columna-izquierda {
  flex: 2;
}

.imagen-con-texto {
  position: relative;
  width: 100%;
}

.imagen-fondo {
  width: 100%;
  border-radius: 12px;
  object-fit: cover;
  display: block;
}

/* Texto superpuesto en la parte inferior de la imagen */
.contenido-superpuesto {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 30px;
  background: rgba(17, 16, 16, 0.6);
  color: #fff;
  border-bottom-left-radius: 12px;
  border-bottom-right-radius: 12px;
}

.titulo {
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 10px;
}

.subtitulo {
  font-size: 1.2rem;
  font-weight: 500;
  margin-bottom: 10px;
}

.descripcion {
  font-size: 1rem;
  line-height: 1.4;
  margin-bottom: 20px;
}

.boton-accion {
  display: inline-block;
  background-color: #ffd700;
  color: #004d99;
  padding: 10px 20px;
  font-weight: bold;
  text-decoration: none;
  border-radius: 6px;
  transition: background-color 0.3s ease;
}

.boton-accion:hover {
  background-color: #ffcc00;
}

/* Columna derecha: tarjetas */
.tarjetas-laterales {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.tarjeta {
  display: flex;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  overflow: hidden;
}

.tarjeta-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
}

.tarjeta-contenido {
  padding: 10px 15px;
  flex: 1;
}

.tarjeta-titulo {
  font-size: 1.2rem;
  font-weight: bold;
  color: #004d99;
  margin-bottom: 5px;
}

.tarjeta-subtitulo {
  font-size: 1rem;
  font-weight: 500;
  color: #0077cc;
  margin-bottom: 5px;
}

.tarjeta-descripcion {
  font-size: 0.9rem;
  color: #333;
  margin-bottom: 5px;
}

.tarjeta-fecha {
  font-size: 0.8rem;
  color: #999;
}

.actividad-pastoral {
  background: #004d99;
  color: #dbdada;
  font-size: x-large;
  text-align: center;
  
}

/*estilo de tarjetas de la parte inferior*/

.seccion-inferior {
  margin-top: 60px;
  padding: 40px 20px;
  background-color: #f5f5f5;
  text-align: center;
}

.titulo-inferior {
  font-size: 1.8rem;
  background: #004d99;
  color: #f8f8f8;
  margin-bottom: 30px;
}

.tarjetas-inferiores {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  flex-wrap: wrap;
}

.tarjeta-inferior {
  flex: 1;
  min-width: 250px;
  background-color: #fff;
  border-radius: 10px;
  padding: 20px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.inferior-titulo {
  font-size: 1.2rem;
  font-weight: bold;
  color: #004d99;
  margin-bottom: 10px;
}

.inferior-subtitulo {
  font-size: 1rem;
  font-weight: 500;
  color: #0077cc;
  margin-bottom: 10px;
}

.inferior-fecha {
  font-size: 0.9rem;
  color: #666;
}


/* Animaciones */
@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.scroll-animar {
  opacity: 0;
  transition: opacity 0.3s ease;
}

.scroll-animar.visible {
  animation: fadeInUp 1s ease-out forwards;
}

@media (max-width: 768px) {

  .tarjetas-inferiores {
    flex-direction: column;
    align-items: center;
  }

  .tarjeta-inferior {
    width: 100%;
    max-width: 400px;
  }

  .inicio-contenedor {
    flex-direction: column;
    gap: 40px;
    padding: 0 10px;
  }

  .columna-izquierda,
  .tarjetas-laterales {
    width: 100%;
  }

  .imagen-fondo {
    height: auto;
    max-height: 300px;
    border-radius: 12px 12px 0 0;
  }

  .contenido-superpuesto {
    position: static;
    background-color: #004d99;
    color: #fff;
    padding: 20px;
    border-radius: 0 0 12px 12px;
    text-align: center;
  }

  .titulo {
    font-size: 1.8rem;
  }

  .subtitulo {
    font-size: 1.1rem;
  }

  .descripcion {
    font-size: 0.95rem;
  }

  .boton-accion {
    width: 100%;
    text-align: center;
    padding: 10px;
    font-size: 1rem;
  }

  .actividad-pastoral {
    font-size: 1.2rem;
    padding: 10px;
  }

  .tarjeta {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }

  .tarjeta-img {
    width: 100%;
    height: auto;
  }

  .tarjeta-contenido {
    padding: 15px;
  }

  .tarjeta-titulo,
  .tarjeta-subtitulo {
    font-size: 1rem;
  }

  .tarjeta-descripcion {
    font-size: 0.9rem;
  }

  .tarjeta-fecha {
    font-size: 0.8rem;
  }
  
}


</style>