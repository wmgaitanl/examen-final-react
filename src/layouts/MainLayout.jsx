import Drawer from "../shared/Drawer";

function MainLayout({ children }) {
    return (
        <>
            <header className="header">
                <span className="menu-icon">☰</span>

                <div className="header-title">
                    0192635 - Yoseth Vanegas
                    0192670 - Wendy Mariana
                </div>
            </header>

            <div className="layout">
                <Drawer />

                <div className="content">
                    {children}
                </div>
            </div>
        </>
    );
}

export default MainLayout;