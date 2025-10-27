import React, { useState } from "react";
import { Header } from "./components/header";
import { Sidebar } from "./components/sidebar";
import { MainContent } from "./components/MainContent";

export default function App() {
  const [sidebarActive, setSidebarActive] = useState(false);
  const [section, setSection] = useState("inicio");

  const toggleSidebar = () => setSidebarActive(!sidebarActive);

  return (
    <>
      <Header onToggleMenu={toggleSidebar} />
      <Sidebar
        isActive={sidebarActive}
        onClose={() => setSidebarActive(false)}
        onSelect={setSection}
      />
      <MainContent section={section} />
    </>
  );
}
