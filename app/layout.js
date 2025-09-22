// Server Component
import './globals.css';
import ThemeProvider from '../components/ThemeProvider';

export const metadata = {
  title: 'Music Distribution',
  description: 'Mini Music Dashboard',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ThemeProvider>
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
