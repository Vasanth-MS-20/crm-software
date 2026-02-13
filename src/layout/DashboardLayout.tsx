import  { useState, type ReactNode } from "react";
import {  useLocation } from "react-router-dom";
import { FiSidebar } from "react-icons/fi";
import { useEffect } from "react";
// import LogoutButton from "@/auth/LogoutButton";
import DashboardMenus from "./DashboardMenus";
import "./dashboardLayout.css";
import { UserButton } from "@clerk/clerk-react";
import ToggleTheme from "@/features/theme/ToggleTheme";

const DashboardLayout = ({ children }: { children: ReactNode }) => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [isOpen, setIsOpen] = useState(true);

  const location = useLocation()

  useEffect(() => {
    const btn: HTMLButtonElement | null = document.querySelector('[data-bs-dismiss="offcanvas"]');
    if (btn) {
      btn.click(); 
    }
  }, [location.pathname]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section
      id="dashboard"
      className="d-flex"
      style={{ maxHeight: "100dvh" }}
    >
      {/* Sidebar (desktop screen) */}
      {!isMobile && <aside
        className={`bg-dark text-white p-3 transition-all shadow-lg ${
          isMobile ? "position-fixed" : "position-fixed"
        }`}
        style={{
          width: isMobile
            ? isOpen
              ? "240px"
              : "0px"
            : isOpen
            ? "240px"
            : "70px",
          height: "100vh",
          left: isMobile && !isOpen ? "-240px" : "0",
          zIndex: 1050,
          transition: "all 0.3s ease",
        }}
      >
        <button
          className="btn btn-sm btn-outline-light border-0 mb-3"
          onClick={() => setIsOpen(!isOpen)}
          style={{ transition: "all 0.3s" }}
        >
          {" "}
          <FiSidebar /> {/* {isOpen ? "<" : ">"} */}{" "}
        </button>

        <DashboardMenus isOpen={isOpen} />

      </aside>}

      {/* Sidebar (mobile screen) */}
      <aside className="offcanvas offcanvas-end w-100" data-bs-theme="dark" id="offcanvasExample" aria-labelledby="offcanvasExampleLabel">
        <div className="offcanvas-header text-white">
          <button type="button" className="btn-close text-white" data-bs-dismiss="offcanvas" aria-label="Close"></button>
        </div>
        <div className="offcanvas-body">
          <DashboardMenus isOpen={true} />
        </div>
      </aside>

      {/* Main Content */}
      <main
        className="flex-grow-1 min-vh-100"
        style={{
          marginLeft: isMobile ? "0" : isOpen ? "240px" : "70px",
          transition: "margin-left 0.3s ease",
          minWidth: 0,             
          overflowX: "hidden",      
        }}
      >
        <div
          className=" bg-dark text-white mb-2 shadow d-flex align-items-center justify-content-between"
          style={{ height: "10dvh" }}
        >
          <div className="w-100 ms-md-2 h6 mb-0 d-flex justify-content-between align-items-center">
            <div>{isMobile ? 'Hello!' : 'Welcome to CRM'}</div>
            {!isMobile &&<div className="d-flex align-items-center gap-3 me-3">
              <ToggleTheme />
              <UserButton />
              {/* <LogoutButton /> */}
            </div>}
          </div>
          <div>

            {/* Toggle Sidebar for mobile */}
            {isMobile && <button className="btn btn-sm btn-outline-light d-inline-block m-2 border-0 mb-3" type="button" data-bs-toggle="offcanvas" data-bs-target="#offcanvasExample" aria-controls="offcanvasExample">
              <FiSidebar />
            </button>}
          </div>
        </div>
        <div className="m-2 p-2">
          {children}
        </div>
      </main>
    </section>
  );
};

export default DashboardLayout;
