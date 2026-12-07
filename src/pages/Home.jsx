import { useEffect } from "react";
import { useLocation } from "react-router-dom";

import HomepageRenderer from "../components/home/HomepageRenderer";

function Home() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;

    const sectionId = location.hash.substring(1);

    const timeout = setTimeout(() => {
      const section = document.getElementById(sectionId);

      section?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 300);

    return () => clearTimeout(timeout);
  }, [location.hash]);

  return <HomepageRenderer />;
}

export default Home;