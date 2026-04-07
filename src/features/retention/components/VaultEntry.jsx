import AdherenceMeter from "./AdherenceMeter";
import MilestoneCard from "./MilestoneCard";

export default function VaultEntry({
  title = "Progress Vault",
  description = "A structured area for milestone tracking, date logging, and future protocol visibility.",
  milestones = [],
  adherence = { completedDays: 0, totalDays: 90 }
}) {
  return (
    <section className="section-shell section-shell--tight">
      <div className="container">
        <div className="grid-2" style={{ alignItems: "start", gap: 24 }}>
          <div className="stack-24">
            <div>
              <p className="eyebrow">Retention</p>
              <h2 className="headline" style={{ marginBottom: 14 }}>{title}</h2>
              <p className="body-md" style={{ maxWidth: 560 }}>{description}</p>
            </div>
            <AdherenceMeter {...adherence} />
          </div>

          <div className="stack-16">
            {milestones.map((milestone) => (
              <MilestoneCard key={milestone.dayLabel} milestone={milestone} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
