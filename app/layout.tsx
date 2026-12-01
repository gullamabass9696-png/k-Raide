import './globals.css';

export const metadata = {
  title: 'K RIDE - Karachi',
  description: 'Karachi Ride Booking Platform',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ur">
      <body>{children}</body>
    </html>
  );
}
