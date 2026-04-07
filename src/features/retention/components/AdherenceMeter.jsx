function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export default function AdherenceMeter({ completedDays = 0, totalDays = 90 }) {
  const safeTotalDays = totalDays > 0 ? totalDays : 90;
  const progress = clamp(Math.round((completedDays / safeTotalDays) * 100), 0, 100);

  return (
    <div className="card" style={{ padding: 24 }}>
      <p className="eyebrow" style={{ marginBottom: 10 }}>Protocol adherence</p>
      <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 16 }}>
        <p className="headline" style={{ fontSize: 36 }}>{progress}%</p>
        <p className="body-sm">{completedDays} of {safeTotalDays} days logged</p>
      </div>
      <div
        aria-hidden="true"
        style={{
          width: "100%",
          height: 10,
          borderRadius: 999,
          background: "rgba(15, 17, 19, 0.08)",
          overflow: "hidden"
        }}
      >
        <div
          style={{
            width: `${progress}%`,
            height: "100%",
            borderRadius: 999,
            background: "linear-gradient(90deg, rgba(255,102,0,0.85) 0%, rgba(255,135,61,0.92) 100%)"
          }}
        />
      </div>
    </div>
  );
}
