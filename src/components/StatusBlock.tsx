type StatusBlockProps = {
  title: string
  message: string
}

export function StatusBlock({ title, message }: StatusBlockProps) {
  return (
    <div className="status-block" role="status">
      <h2>{title}</h2>
      <p>{message}</p>
    </div>
  )
}
