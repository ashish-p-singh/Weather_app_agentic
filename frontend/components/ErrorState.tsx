interface ErrorStateProps {
  title: string;
  message: string;
}

export function ErrorState({ title, message }: ErrorStateProps) {
  return (
    <div className="alert alert-danger mb-0 rounded-4 border-0 shadow-sm" role="alert">
      <p className="mb-1 fw-semibold">{title}</p>
      <p className="mb-0">{message}</p>
    </div>
  );
}
