import { useEffect } from 'react';
import { useApp } from '../../context/AppContext';

export default function Modal() {
  const { modal, closeModal } = useApp();

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') closeModal(); };
    if (modal.open) document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [modal.open, closeModal]);

  if (!modal.open) return null;

  return (
    <div className="modal-overlay active" onClick={(e) => { if (e.target === e.currentTarget) closeModal(); }}>
      <div className="modal-container">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h3 id="modal-title" style={{ fontSize: '1.4rem' }}>{modal.title}</h3>
          <button onClick={closeModal} style={{ fontSize: '1.5rem', color: 'var(--text-muted)', cursor: 'pointer', background: 'none', border: 'none' }}>&times;</button>
        </div>
        <div id="modal-body">
          {typeof modal.content === 'string'
            ? <div dangerouslySetInnerHTML={{ __html: modal.content }} />
            : modal.content
          }
        </div>
      </div>
    </div>
  );
}
