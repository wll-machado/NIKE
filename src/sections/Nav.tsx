import headerLogo from '../assets/images/header-logo.svg'
import hamburguer from '../assets/icons/hamburger.svg';
import {navLinks} from '../constants/index.ts';

interface NavLink {
  href: string;
  label: string;
}

const Nav = () => {
  return (
    <header className='padding-x py-8 absolute z-10 w-full'>
       <nav className='flex justify-between items-center'>
        <a href="/">
            <img src={headerLogo} alt="Nike Logo" width={130} height={29}/>
        </a>
        <ul className='flex-1 flex justify-center items-center gap-16 max-lg:hidden' >
            {navLinks.map((link: NavLink) => (
                <li key={link.href}>
                    <a href={link.href} className='font-montserrat leading-normal text-lg text-slate-gray'>{link.label}</a>
                </li>
            ))}
        </ul>
        <div className='hidden max-lg:block'>
            <img src={hamburguer} alt="Menu" width={25} height={25}/>
        </div>
        </nav> 
    </header>
  )
}

export default Nav
