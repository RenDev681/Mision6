import "./globals.css";
import Navbar from "../componentes/Navbar";

export const metadata = {
  title: "Historia de Japón",
  description: "Un recorrido por la historia japonesa",
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
