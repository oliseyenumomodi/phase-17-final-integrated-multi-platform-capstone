export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header>
          <strong>BrightPath Service Portal</strong>
          <nav aria-label="Primary">
            <a href="/requests">My requests</a>
            <a href="/requests/new">Create request</a>
          </nav>
        </header>
        <main>{children}</main>
      </body>
    </html>
  )
}
