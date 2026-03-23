import { useState } from 'react';
import { UtilisateurContext } from './UtilisateurContext';
import FormulaireControle from './FormulaireControle';
import FormulaireNonControle from './FormulaireNonControle';
import TemperatureConvertor from './TemperatureConvertor';
import Profil from './Profil';

function App() {
  const [utilisateur, setUtilisateur] = useState({ nom: 'Ikram', connecte: true });

  return (
    <UtilisateurContext.Provider value={{ utilisateur, setUtilisateur }}>
      <div style={{ maxWidth: '500px', margin: '40px auto', fontFamily: 'sans-serif', padding: '0 16px' }}>
        <h1 style={{ fontSize: '22px', borderBottom: '2px solid #333', paddingBottom: '10px', marginBottom: '30px' }}>
          TP React débutant
        </h1>

        <h2 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '12px' }}>Formulaire Contrôlé</h2>
        <FormulaireControle />
        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '32px 0' }} />

        <h2 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '12px' }}>Formulaire Non-Contrôlé</h2>
        <FormulaireNonControle />
        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '32px 0' }} />

        <h2 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '12px' }}>Lifting State Up</h2>
        <TemperatureConvertor />
        <hr style={{ border: 'none', borderTop: '1px solid #eee', margin: '32px 0' }} />

        <h2 style={{ fontSize: '14px', textTransform: 'uppercase', letterSpacing: '0.1em', color: '#888', marginBottom: '12px' }}>Profil Utilisateur</h2>
        <Profil />
      </div>
    </UtilisateurContext.Provider>
  );
}

export default App;