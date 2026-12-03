
import HomepageRenderer from "./components/home/HomepageRenderer";
import LanguageSwitcher from "./components/common/LanguageSwitcher";

function App() {
  return (
    <main>
      <div className="flex justify-end p-4">
        <LanguageSwitcher />
      </div>

      <HomepageRenderer />
    </main>
  );
}

export default App;
