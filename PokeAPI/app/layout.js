import './globals.css';

export const metadata = {
  title: 'Pokédex',
  description: 'Pokédex by Roach Killjoy',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
