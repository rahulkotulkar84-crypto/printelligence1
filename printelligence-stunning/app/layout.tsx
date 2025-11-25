import './globals.css'
export const metadata = {
  title: 'Printelligence — Luxury Printing',
  description: 'Where luxury meets precision in printing'
}
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
