// app/layout.jsx
import "./globals.css";
import { UserProvider } from "@/context/UserContext";

export const metadata = {
  title: "HabitBack — Habit Analytics Dashboard",
  description: "Track your recovery, one day at a time",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="preconnect"
          href="https://fonts.googleapis.com"
        />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {/* UserProvider makes userId available to every page */}
        <UserProvider>
          {children}
        </UserProvider>
      </body>
    </html>
  );
}
