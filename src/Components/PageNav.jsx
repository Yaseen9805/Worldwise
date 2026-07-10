import {NavLink } from "react-router-dom"
import styles from './PageNav.module.css'
import Logo from "./Logo"
function PageNav() {
    return (
        <nav className={styles.nav}>
            <Logo/>
            <div className={styles.adjust}>
                <ul>
                <li>
                    <NavLink to="/product">Products</NavLink>
                </li>
            </ul>
            <ul>
                <li>
                    <NavLink to="/pricing">Pricing</NavLink>
                </li>
            </ul>
            <ul>
                <li>
                    <NavLink className={styles.ctaLink} to="/login">Login</NavLink>
                </li>
            </ul>
            </div>
            
        </nav>
    )
}

export default PageNav