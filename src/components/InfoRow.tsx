const InfoRow = ({ icon: Icon, value, href }: any) => {
  if (!value) return null;
  const content = (
    <div className="flex items-center gap-3 rounded-xl px-1 py-1.5 text-sm text-nb-ink transition hover:text-nb-muted">
      <Icon className="h-4 w-4" />
      <span className="truncate">{value}</span>
    </div>
  );
  return href ? (
    <a href={href} className="block">
      {content}
    </a>
  ) : (
    content
  );
};

export default InfoRow;
