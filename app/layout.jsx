
import "./globals.css";

export const metadata = {
  title: "Job Consultancy",
  description: "Modern Job Consultancy Website",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-br from-blue-950 via-black to-blue-900 text-white overflow-x-hidden">
        {children}
      </body>
    </html>
  );
}