import "./globals.css";

export const metadata = {
  title: "User Manager — Gestión de usuarios",
  description: "Aplicación de gestión de usuarios con autenticación",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
