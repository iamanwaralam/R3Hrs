export default function MilestoneCard({ milestone }) {
  if (!milestone) {
    return null;
  }

  return (
    <article className="card" style={{ padding: 24 }}>
      <p className="eyebrow" style={{ marginBottom: 10 }}>{milestone.dayLabel}</p>
      <p className="body-md" style={{ color: "var(--color-black)", marginBottom: 8 }}>
        {milestone.title}
      </p>
      <p className="body-sm">{milestone.description}</p>
    </article>
  );
}
