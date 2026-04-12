import { Inter } from 'next/font/google';
import './globals.css';
import { AppProvider } from '../context/AppContext';

const inter = Inter({ subsets: ['latin'] });

export const metadata = {
  title: 'AI Textile Upcycler',
  description: 'AI-assisted textile waste upcycling system',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.className}>
      <body>
        <div className="bg-mesh"></div>
        <AppProvider>
          <div className="container">
            <header className="header">
              <h1>AI Textile Upcycler</h1>
              <p>Sustainable fashion through artificial intelligence</p>
            </header>
            
            <main>
              {children}
            </main>
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
