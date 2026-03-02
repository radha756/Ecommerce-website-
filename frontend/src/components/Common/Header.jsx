import Topbar from "../Layout/Topbar"
import Navbar from "./Navbar"

const Header = () => {
  return (
    <div>
        <header className="border-b border-gray-200">
        {/*  TopBar  */}
        <Topbar />
        {/* Navbar  */}
        <Navbar />
        {/* Card Drawer  */}
        </header>
    </div>
  )
}

export default Header
