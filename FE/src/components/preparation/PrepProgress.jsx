export default function PrepProgress({ completed, total, daysLeft }) {
  const percent = Math.round(completed / total * 100);
  let countdown = 'Add an interview date to see your countdown.';
  if (daysLeft === 0) countdown = 'Your interview is today.';
  else if (daysLeft > 0) countdown = `${daysLeft} ${daysLeft === 1 ? 'day' : 'days'} until your interview.`;
  else if (daysLeft < 0) countdown = 'Your interview date has passed.';

  return (
    <section className="dash-panel planner-progress">
      <h2>Study progress</h2>
      <p><strong>{completed} of {total}</strong> days completed</p>
      <progress className="dash-meter" aria-label="Study progress" value={percent} max={100} />
      <p className="catalog-description">{countdown}</p>
    </section>
  );
}
