import React, { useState } from 'react';
import './Metodologias.css';

const Metodologias = () => {
  const [modal, setModal] = useState(null);

  const datos = {
    cascada: {
      t: "Modelo en Cascada",
      
      // AQUÍ PONES LA RUTA DE TU IMAGEN. 
      // Si usas Create React App o Vite, pon la imagen en la carpeta 'public' o impórtala arriba.
      img: "/1_cascada.png", 
      c: [
        "1. Requisitos", 
        "2. Diseño", 
        "3. Implementación", 
        "4. Pruebas", 
        "5. Mantenimiento"
      ],
    },
    v: {
      t: "Modelo en V",
     
      img: "2_modelo_v.png", 
      c: [
        "Variante de cascada enfocada en calidad.", 
        "Cada etapa de desarrollo tiene su propia prueba."
      ],
      
    },
    agiles: {
      t: "Metodologías Ágiles",
     
      img: "3_agiles.png", 
      c: [
        "Iterativo: Ciclos cortos.", 
        "Incremental: Entregas pequeñas.", 
        "Colaborativo: Comunicación continua."
      ],
     
    },
    scrum: {
      t: "Scrum",
      
      img: "4_scrum.png", 
      c: [
        "Sprints: Ciclos de trabajo de 1 a 4 semanas.", 
        "Product Owner: Define prioridades.", 
        "Scrum Master: Facilita el proceso.", 
        "Equipo: Construye la solución."
      ],
      p: ""
    },
    kanban: {
      t: "Kanban",
      
      img: "5_kanvan.png", 
      c: [
        "Usa tableros para limitar el trabajo en curso (WIP).",
        "Previene cuellos de botella."
      ],
      
    },
    xp: {
      t: "Extreme Programming (XP)",
      img: "6_xp.png", 
      c: [
        "Programación en parejas.",
        "Pruebas unitarias constantes.",
        "Lanzamientos frecuentes."
      ],
      
    },
    hibridas: {
      t: "Metodologías Híbridas",
      img: "7_hibridas_modernas.png", 
      c: [
        "Espiral: Análisis iterativo de riesgos.", 
        "DevOps: Integración y despliegue continuo.", 
        "Lean: Eliminación de desperdicios."
      ],
     
    }
  };

  return (
    <div className="met-section">
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <h1 style={{ color: 'black', fontSize: '2.5rem', fontWeight: 'bold' }}>
          METODOLOGÍAS DE DESARROLLO DE SW
        </h1>
        <h3 style={{ color: 'black', fontWeight: 'bold', fontSize: '1.4rem', marginTop: '10px' }}>
          ¿Cuál es una metodología de desarrollo de software?
        </h3>
        <p style={{ color: 'black', maxWidth: '800px', margin: '15px auto', fontSize: '1.2rem', lineHeight: '1.5', fontWeight: '500' }}>
          Las metodologías de desarrollo de software son un conjunto de técnicas y métodos organizativos que se aplican para diseñar soluciones de software informático. El objetivo es intentar organizar los equipos de trabajo.
        </p>
      </div>
      
      <h2 className="met-types-title" style={{ color: 'black' }}>TIPOS DE METODOLOGÍAS</h2>
      
      <div className="met-grid">
        <button className="m-btn m-cascada" onClick={() => setModal('cascada')}>CASCADA</button>
        <button className="m-btn m-v" onClick={() => setModal('v')}>MODELO V</button>
        <button className="m-btn m-agiles" onClick={() => setModal('agiles')}>ÁGILES</button>
        <button className="m-btn m-scrum" onClick={() => setModal('scrum')}>SCRUM</button>
        <button className="m-btn m-kanban" onClick={() => setModal('kanban')}>KANBAN</button>
        <button className="m-btn m-xp" onClick={() => setModal('xp')}>XP</button>
        <button className="m-btn m-hibridas" onClick={() => setModal('hibridas')}>HÍBRIDAS</button>
      </div>

      <div className="jira-section" style={{ marginTop: '50px', textAlign: 'center' }}>
        <a 
          href="https://ingreyeslara.atlassian.net/jira/software/projects/APA/boards/253?atlOrigin=eyJpIjoiZjc5M2M3Mzk2Y2YxNGE2YTg2NTZhZTdiMjY3ZDE2MTQiLCJwIjoiaiJ9" 
          target="_blank" 
          rel="noreferrer"
          style={{
            display: 'inline-block',
            color: '#6332fa',
            textDecoration: 'none',
            border: '3px solid #6332fa',
            padding: '12px 40px',
            borderRadius: '8px',
            fontWeight: 'bold',
            fontSize: '1.1rem'
          }}
        >
          ---- JIRA ----
        </a>
      </div>

      {modal && (
        <div className="m-overlay">
          <div className="m-modal">
            <button className="m-close" onClick={() => setModal(null)}>&times;</button>
            <h2 className="m-t">{datos[modal].t}</h2>
            <p className="m-s">{datos[modal].s}</p>
            
            {/* AQUÍ ESTÁ LA NUEVA LÓGICA DE LA IMAGEN */}
            <div className="m-body" style={{ textAlign: 'center', margin: '20px 0' }}>
              {datos[modal].img ? (
                <img 
                  src={datos[modal].img} 
                  alt={datos[modal].t} 
                  style={{ maxWidth: '100%', height: 'auto', borderRadius: '4px' }} 
                />
              ) : (
                // Si no hay imagen, imprime los textos como lo hacía antes
                datos[modal].c.map((item, i) => <p key={i} style={{ textAlign: 'left' }}>{item}</p>)
              )}
            </div>

            <p className="m-f" style={{ fontSize: '0.9rem', color: '#555' }}>{datos[modal].p}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Metodologias;