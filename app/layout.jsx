export const metadata = {
  title: 'HotelBook',
  description: 'HotelBook · demo de reservas hoteleras para Vercel',
}

import './globals.css'

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
