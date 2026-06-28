import "./globals.css";
import ClientLayout from "./components/ClientLayout";

export const metadata = {
  title: "UPSC Study Buddy",
  description: "AI-Powered Preparation & Knowledge System"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <ClientLayout>{children}</ClientLayout>
      </body>
    </html>
  );
}
