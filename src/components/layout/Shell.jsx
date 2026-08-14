import Navbar from "./Navbar";
import Footer from "./Footer";
export default function Shell({ children }) {
  return (
    <div className="flex min-h-screen flex-col">
      <header>
        <Navbar />
      </header>
      <main className="flex-1">{children}</main>
      <Footer/>
    </div>
  );
}