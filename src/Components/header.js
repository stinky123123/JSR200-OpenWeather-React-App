import React, { Component } from "react";
import { NavLink } from 'react-router-dom';
import { Navmenu } from './navmenu';


export class Header extends Component {
    render() {
        return (

                <div className="minHeader">
                    <NavLink to="/"><img src="./logo.png" alt="Logo" height="50" width="110" /></NavLink>
                    <Navmenu />
                </div>

        )
    }
}

export default Header