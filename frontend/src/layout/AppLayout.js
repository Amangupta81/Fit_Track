import Header from "./Header";
import Footer from "./Footer";
import { Outlet } from 'react-router-dom';
function AppLayout({ children }) {
    return(
        <>
        <Header />
        <Outlet />
        <Footer/>
        </>
    );
}

export default AppLayout;