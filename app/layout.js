import './globals.css';
import { QuizProvider } from '../src/context/QuizContext';

export const metadata = {
  title:       'Country Quiz',
  description: 'Test your world geography knowledge',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-navy min-h-screen">
        <QuizProvider>
          {children}
        </QuizProvider>
      </body>
    </html>
  );
}
