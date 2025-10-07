import React, { Component } from "react";
import { NavLink } from 'react-router-dom';

export class Navmenu extends Component {
    render() {
        return (

                <div className="navMenu">
                    <nav>
                        <ul>
                            <li>
                                <NavLink to="/" className={({ isActive }) => (isActive ? "activLink" : undefined)}>
                                Home
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/weather" className={({ isActive }) => (isActive ? "activLink" : undefined)}>
                                Weather
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/climate" className={({ isActive }) => (isActive ? "activLink" : undefined)}>
                                Climate
                                </NavLink>
                            </li>
                            <li>
                                <NavLink to="/about" className={({ isActive }) => (isActive ? "activLink" : undefined)}>
                                About
                                </NavLink>
                            </li>
                        </ul>
                    </nav>
                </div>

        )
    }
}

export default Navmenu