const NOTICE_ICONS = {
  error: "✖",
  warning: "⚠",
  info: "i",
};

export default function Notification({ notice, onClose }) {
  if (!notice) {
    return null;
  }

  const icon = NOTICE_ICONS[notice.type] || NOTICE_ICONS.info;

  return (
    <div className={`notice notice-${notice.type}`}>
      <div className="notice-body">
        <span className="notice-icon">{icon}</span>
        <div>
          <strong>{notice.title}</strong>
          <div>{notice.message}</div>
        </div>
      </div>
      <button type="button" className="btn" onClick={onClose}>
        Закрыть
      </button>
    </div>
  );
}
