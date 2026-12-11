export default function RoundBuilder({ rounds, onChange }) {
  const updateRound = (index, field, value) => {
    const updated = rounds.map((r, i) => i === index ? { ...r, [field]: value } : r);
    onChange(updated);
  };

  const addRound = () => {
    if (rounds.length >= 12) return;
    onChange([...rounds, { type: 'Technical Round 1 (DSA & Coding)', duration: '', difficulty: 'Medium', topics: '', questions: '' }]);
  };

  const removeRound = (index) => {
    if (rounds.length <= 1) return;
    onChange(rounds.filter((_, i) => i !== index));
  };

  return (
    <div className="rounds-builder">
      {rounds.map((round, index) => (
        <div key={index} className="round-entry glass-panel">
          <div className="round-entry-header">
            <h4>Round {index + 1}</h4>
            {rounds.length > 1 && (
              <button type="button" className="btn-remove-round" onClick={() => removeRound(index)}>Remove</button>
            )}
          </div>
          <div className="round-fields">
            <select value={round.type} onChange={e => updateRound(index, 'type', e.target.value)} className="form-input">
              <option>Online Assessment (OA)</option>
              <option>Technical Round 1 (DSA & Coding)</option>
              <option>Technical Round 2 (System Design & LLD)</option>
              <option>Technical Round 3</option>
              <option>Bar Raiser & Behavioral</option>
              <option>HR / Culture Fit</option>
            </select>
            <select value={round.difficulty} onChange={e => updateRound(index, 'difficulty', e.target.value)} className="form-input">
              <option>Easy</option>
              <option>Medium</option>
              <option>Hard</option>
            </select>
            <input type="text" className="form-input" placeholder="Duration (e.g. 60 min)" value={round.duration} onChange={e => updateRound(index, 'duration', e.target.value)} maxLength={60} />
            <input type="text" className="form-input" placeholder="Topics covered (comma separated)" value={round.topics} onChange={e => updateRound(index, 'topics', e.target.value)} maxLength={600} />
            <textarea className="form-input" placeholder="Questions asked (comma separated)" value={round.questions} onChange={e => updateRound(index, 'questions', e.target.value)} maxLength={2000} rows={2} />
          </div>
        </div>
      ))}
      <button type="button" className="btn btn-outline" onClick={addRound} disabled={rounds.length >= 12}>+ Add Another Round</button>
    </div>
  );
}
