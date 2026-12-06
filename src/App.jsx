import HomepageRenderer from "./components/home/HomepageRenderer";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
function App() {
  return (
    <main>
      <Navbar />
      <HomepageRenderer />
      <Footer />
    </main>
  );
}

export default App;