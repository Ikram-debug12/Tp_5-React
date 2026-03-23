import { useContext, useState } from 'react';
import { UtilisateurContext } from './UtilisateurContext';

function Profil() {
  const { utilisateur, setUtilisateur } = useContext(UtilisateurContext);
  const [nomInput, setNomInput] = useState('');

  const deconnexion = () => setUtilisateur({ nom: '', connecte: false });
  const connexion = () => {
    if (!nomInput.trim()) return;
    setUtilisateur({ nom: nomInput, connecte: true });
    setNomInput('');
  };

  return (
    <div style={{ fontFamily: 'sans-serif', fontSize: '14px' }}>
      {utilisateur.connecte ? (
        <>
          <p style={{ marginBottom: '10px', color: '#333' }}>
            Bienvenue, <strong>{utilisateur.nom}</strong>
          </p>
          <button
            onClick={deconnexion}
            style={{ padding: '8px 14px', background: '#333', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Se déconnecter
          </button>
        </>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p style={{ color: '#aaa' }}>Veuillez vous connecter.</p>
          <input
            type="text"
            value={nomInput}
            onChange={(e) => setNomInput(e.target.value)}
            placeholder="Votre nom"
            style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }}
          />
          <button
            onClick={connexion}
            style={{ padding: '8px 14px', background: '#333', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
          >
            Se connecter
          </button>
        </div>
      )}
    </div>
  );
}

export default Profil;