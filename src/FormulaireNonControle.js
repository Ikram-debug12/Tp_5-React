import { useRef } from 'react';

function FormulaireNonControle() {
  const nomRef = useRef();
  const emailRef = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    const nom = nomRef.current.value;
    const email = emailRef.current.value;
    alert(`Nom : ${nom}, Email : ${email}`);
  };

  return (
    <div style={{ maxWidth: '400px', margin: '40px auto', fontFamily: 'sans-serif' }}>
      <h2 style={{ marginBottom: '20px' }}>Formulaire Non Contrôlé</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <input
          type="text"
          ref={nomRef}
          placeholder="Nom"
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px' }}
        />
        <input
          type="email"
          ref={emailRef}
          placeholder="Email"
          style={{ padding: '10px', border: '1px solid #ccc', borderRadius: '6px', fontSize: '14px' }}
        />
        <button
          type="submit"
          style={{ padding: '10px', background: '#333', color: '#fff', border: 'none', borderRadius: '6px', cursor: 'pointer', fontSize: '14px' }}
        >
          Envoyer
        </button>
      </form>
    </div>
  );
}

export default FormulaireNonControle;