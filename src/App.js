import profilee from './profilee.png'; 
import './App.css';
import Metodologias from './Metodologias';
import { useState } from 'react';
import { useGoogleLogin } from '@react-oauth/google';

function App() {
  const [seccion, setSeccion] = useState('inicio');
  const [user, setUser] = useState(null);

  const handleGoogleLogin = useGoogleLogin({
    onSuccess: credentialResponse => {
      console.log('Login exitoso:', credentialResponse);
      setUser(credentialResponse);
      setSeccion('parcial3');
    },
    onError: () => console.log('Error al iniciar sesión con Google'),
  });

  const handleLogout = () => {
    setUser(null);
    setSeccion('inicio');
  };

  return (
    <div className="App">
      <header className="App-header">
        {seccion === 'inicio' ? (
          <>
            <img src={profilee} className="profile-img" style={{ width: 200, height: 200 }} alt="perfil"/>
            <h1>ANÁLISIS Y DISEÑO DE SOFTWARE</h1>
            <p className="student-name">
              Alumno(a): <strong>Casiano Gamiz Juan David</strong>
            </p>
            <div className="links-container">
              <a className="App-link" href="https://www.linkedin.com/in/juan-david-casiano-839091229" target="_blank" rel="noopener noreferrer">LINKED IN DE MI PERFIL</a>
              <br />
              <a className="App-link" href="./index2.html">DOCUMENTACIÓN PARCIAL 1</a>
              <br />
              <button onClick={() => setSeccion('parcial2')} className="App-link" style={{background:'none', border:'none', color: '#61dafb', cursor:'pointer', font: 'inherit', textDecoration: 'underline'}}>
                DOCUMENTACIÓN PARCIAL 2
              </button>
              <br />
              <br />
              {/* Botón de Google Sign-In */}
              <button 
                onClick={() => handleGoogleLogin()}
                style={{
                  padding: '12px 20px',
                  backgroundColor: '#1f2937',
                  border: '1px solid #4b5563',
                  color: 'white',
                  borderRadius: '8px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: '500',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  margin: '0 auto'
                }}
              >
                <img 
                  src="https://www.gstatic.com/firebaseapp/v8_4_1/images/firebase-logo.png"
                  alt="Google"
                  style={{ width: '20px', height: '20px' }}
                />
                Acceder como {user ? user.email : 'Casiano Gamiz'}
              </button>
              {user && <p style={{ color: '#61dafb', marginTop: '10px', fontSize: '14px' }}>✓ Sesión iniciada</p>}
            </div>
          </>
        ) : seccion === 'parcial2' ? (
          /* SECCIÓN PARCIAL 2 */
          <div style={{width: '100%', backgroundColor: 'white', minHeight: '100vh', padding: '40px 20px', boxSizing: 'border-box'}}>
            <button onClick={() => setSeccion('inicio')} style={{marginBottom: '30px', padding: '10px 20px', cursor: 'pointer', borderRadius: '5px'}}>VOLVER</button>
            
            <Metodologias />

            {/* CRÉDITOS FINALES */}
            <div style={{marginTop: '60px', textAlign: 'center', paddingBottom: '40px'}}>
                <p style={{fontSize: '2.2rem', fontWeight: 'bold', margin: '10px 0', color: 'black'}}>
                    Casiano Gamiz Juan David
                </p>
                <p style={{fontStyle: 'italic', color: '#6332fa', fontSize: '1.6rem', fontWeight: '500'}}>
                    "Las oportunidades no ocurren las creas"
                </p>
            </div>
          </div>
        ) : (
          /* SECCIÓN PARCIAL 3 - SESIÓN INICIADA */
          <div style={{width: '100%', backgroundColor: '#1a1a2e', minHeight: '100vh', padding: '40px 20px', boxSizing: 'border-box', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <img src={profilee} className="profile-img" style={{ width: 150, height: 150, marginBottom: '30px' }} alt="perfil"/>
            <h1 style={{color: '#61dafb', textAlign: 'center', marginBottom: '10px'}}>Bienvenido(a) Espectador</h1>
            <p style={{color: '#ffffff', textAlign: 'center', marginBottom: '40px', fontSize: '16px'}}>Evaluación Parcial 3</p>
            
            <div className="links-container" style={{display: 'flex', flexDirection: 'column', gap: '15px', alignItems: 'center'}}>
              {/* Botón descargar ERS */}
              <button 
                onClick={() => {
                  const link = document.createElement('a');
                  link.href = '/ers.pdf';
                  link.download = 'ERS_Proyecto.pdf';
                  link.click();
                }}
                style={{
                  padding: '12px 30px',
                  backgroundColor: '#61dafb',
                  border: '2px solid #61dafb',
                  color: '#1a1a2e',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  minWidth: '300px',
                  textAlign: 'center'
                }}
              >
                DESCARGAR DOCUMENTO ERS DEL PROYECTO
              </button>

              {/* Link tablero Jira */}
              <a 
                href="https://jonhdavidgamiz-1776304111098.atlassian.net/jira/software/projects/SCRUM/summary"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  padding: '12px 30px',
                  backgroundColor: '#1f2937',
                  border: '2px solid #61dafb',
                  color: '#61dafb',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  minWidth: '300px',
                  textAlign: 'center',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}
              >
                TABLERO JIRA INCOMPLETO (SE FUSIONÓ CON CUENTA INSTITUCIONAL Y DESAPARECIÓ LO MÍO)
              </a>

              {/* Botón cerrar sesión */}
              <button 
                onClick={handleLogout}
                style={{
                  padding: '12px 30px',
                  backgroundColor: '#dc2626',
                  border: '2px solid #dc2626',
                  color: 'white',
                  borderRadius: '5px',
                  cursor: 'pointer',
                  fontSize: '14px',
                  fontWeight: 'bold',
                  minWidth: '300px',
                  marginTop: '20px'
                }}
              >
                CERRAR SESIÓN PARCIAL 3
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

export default App;