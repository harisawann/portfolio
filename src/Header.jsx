import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Home from './Home';
import Project from './Project';
import Tech from './Tech';
import About from './About';

const navbarItem =
    "lg:cursor-pointer lg:text-xl lg:relative lg:transition lg:duration-200 lg:ease-linear lg:hover:-translate-y-1 lg:hover:scale-110 lg:after:absolute lg:after:left-0 lg:after:-bottom-1 lg:after:h-[2px] lg:after:w-0 lg:after:bg-black lg:after:transition-all lg:after:duration-200 lg:hover:after:w-full text-2xl my-2";

const header =
    "top-0 sticky lg:pl-30 lg:pr-60 lg:h-[100px] lg:w-[100%] bg-[#184e77] shadow-[inset_0_-10px_20px_rgba(0,0,0,0.35)] lg:z-10 lg:relative lg:flex lg:justify-between lg:items-center w-[100%] h-[80px] flex items-center";

function Header() {
    const [menu, setMenu] = useState(false);
    const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

    useEffect(() => {
        const resize = () => setIsMobile(window.innerWidth < 768);
        window.addEventListener('resize', resize);
        return () => window.removeEventListener('resize', resize);
    }, []);



    function phone() {
        return (
            <>
                <div className={header}>
                    <div
                        className="text-4xl ml-2 cursor-pointer lg:hidden"
                        onClick={() => {
                            setMenu(prev => {
                                const next = !prev
                                document.body.style.overflow = next ? 'hidden' : 'auto'
                                window.scrollTo(0, 0)
                                return next
                            })
                        }}

                    >
                        ☰
                    </div>

                    <div className="absolute text-4xl left-1/2 -translate-x-1/2 font-semibold">
                        PortFolio
                    </div>
                </div>

                {menu && (
                    <div className="lg:hidden absolute top-[80px] bg-[#184e77] h-[calc(100vh-80px)] w-full px-10 py-5">
                        <div className={navbarItem}
                            onClick={() => setMenu(!menu)}><Link to="/home">Home</Link></div>
                        <div className={navbarItem} onClick={() => setMenu(!menu)}><Link to="/project">Projects</Link></div>
                        <div className={navbarItem} onClick={() => setMenu(!menu)}><Link to="/technologies">Technologies</Link></div>
                        <div className={navbarItem} onClick={() => setMenu(!menu)}><Link to="/about">About me</Link></div>
                    </div>
                )}
            </>
        );
    }

    function pc() {
        return (
            <div className="pl-30 pr-60 h-[100px] w-full bg-[#184e77] shadow-[inset_0_-10px_20px_rgba(0,0,0,0.35)]  flex justify-between items-center">
                <div className="text-4xl font-semibold">PortFolio</div>
                <div className="flex gap-25 text-xl">
                    <div className={navbarItem}><Link to="/home">Home</Link></div>
                    <div className={navbarItem}><Link to="/project">Projects</Link></div>
                    <div className={navbarItem}><Link to="/technologies">Technologies</Link></div>
                    <div className={navbarItem}><Link to="/about">About me</Link></div>
                </div>
            </div>
        );
    }

    return (
        <>
            {isMobile ? phone() : pc()}
        </>
    )
}

export default Header;
