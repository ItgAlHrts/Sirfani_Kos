/** Decorative CSS-illustrated room preview used when room photos are not yet uploaded. */
export default function RoomVisual({
  variant = 0,
  large = false,
}: {
  variant?: number;
  large?: boolean;
}) {
  return (
    <div className={`room-visual room-v${variant} ${large ? "large" : ""}`}>
      <div className="window" />
      <div className="bed">
        <span />
      </div>
      <div className="desk" />
      <div className="lamp" />
    </div>
  );
}
