import { useState } from 'react';

function FormulaireControle() {
  const [nom, setNom] = useState('');
  const [email, setEmail] = useState('');
  const [motDePasse, setMotDePasse] = useState('');
  const [erreur, setErreur] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nom || !email || !motDePasse) {
      setErreur('Veuillez remplir tous les champs.');
      return;
    }
    setErreur('');
    alert(`Nom : ${nom}\nEmail : ${email}\nMot de passe : ${motDePasse}`);
  };

  return (
    <div style={{ fontFamily: 'sans-serif', fontSize: '14px' }}>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          placeholder="Nom"
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }}
        />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Email"
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }}
        />
        <input
          type="password"
          value={motDePasse}
          onChange={(e) => setMotDePasse(e.target.value)}
          placeholder="Mot de passe"
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px' }}
        />
        {erreur && <p style={{ color: 'red', fontSize: '13px' }}>{erreur}</p>}
        <button
          type="submit"
          style={{ padding: '10px', background: '#333', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer' }}
        >
          S'inscrire
        </button>
      </form>
    </div>
  );
}

export default FormulaireControle;