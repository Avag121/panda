import './header.css'

export default function Header() {
    return (
        <div>
            <nav className='header'>
                <h1 className='logo'>WildWorld</h1>
                <ul className='nav_list'>
                    <li><a href="#">Home</a></li>
                    <li><a href="#">Animals</a></li>
                    <li><a href="#">Nature</a></li>
                    <li><a href="#">About</a></li>
                    <li><a href="#">Contact</a></li>
                </ul>
                <input type="text" placeholder='Search...' className='inp'/>
            </nav>
        </div>
    )
}

