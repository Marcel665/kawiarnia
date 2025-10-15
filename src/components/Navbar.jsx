import Logo from '../assets/logo.svg'
import { CiFacebook, CiYoutube, CiInstagram } from "react-icons/ci";

const Navbar = () => {
    return (
        <nav>
            <h1>
                <img src={Logo} alt="logo" title="logo"/>
                Kropla
            </h1>
            <menu>
                <button>Start</button>
                <button>O nas</button>
                <button>Menu</button>
                <button>Opinie</button>
                <button>Contact</button>
                <div>
                    <a href="#" title="facebook">
                        <CiFacebook/>
                    </a>
                    <a href="#" title="instagram">
                        <CiInstagram/>
                    </a>
                    <a href="#" title="youtube">
                        <CiYoutube/>
                    </a>
                </div>
            </menu>
        </nav>
    );
}
 
export default Navbar;