type PageHeaderProps = {
  title: string
  subtitle?: string
  children?: React.ReactNode
}

export function PageHeader({ title, subtitle, children }: PageHeaderProps) {
  return (
    <header className="page-header">
      <div className="section-container-wide page-header-inner">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
        {children && <div>{children}</div>}
      </div>
    </header>
  )
}
