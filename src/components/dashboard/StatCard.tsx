import Icon from "@/components/common/Icon";

/** Summary metric card displayed on the owner overview dashboard. */
export default function StatCard({
  label,
  value,
  tone,
  icon,
  onClick,
}: {
  label: string;
  value: number;
  tone: string;
  icon: string;
  onClick?: () => void;
}) {
  if (onClick) {
    return (
      <button type="button" className="stat-card interactive" onClick={onClick}>
        <span className={`stat-icon ${tone}`}>
          <Icon name={icon} />
        </span>
        <div>
          <strong>{value}</strong>
          <p>{label}</p>
        </div>
      </button>
    );
  }

  return (
    <div className="stat-card">
      <span className={`stat-icon ${tone}`}>
        <Icon name={icon} />
      </span>
      <div>
        <strong>{value}</strong>
        <p>{label}</p>
      </div>
    </div>
  );
}
