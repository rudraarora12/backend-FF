export default function Badge({ children, variant = 'cyan', style = {} }) {
  return (
    <span className={`badge badge-${variant}`} style={style}>
      {children}
    </span>
  );
}
