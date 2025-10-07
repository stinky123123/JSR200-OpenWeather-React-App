import React, { Component } from "react";
import { NavLink } from 'react-router-dom';
import { Navmenu } from './navmenu';

export class Footer extends Component {
    render() {
        return (

                <div className="minFooter">
                    <div className="footerSection">
                        <h3>Contact</h3>
                        <hr />
                        <h4>Phone</h4>
                        <p>Reception: 0123-456 789</p>
                        <p>Support: 0123-456 789</p>
                        <br />
                        <h4>Email</h4>
                        <p><a href="#">support@website.com</a></p>
                        <p><a href="#">customerservice@website.com</a></p>
                        <br />
                        <NavLink to="/"><img src="./logo.png" alt="Logo" height="50" width="110" /></NavLink>
                    </div>

                    <div className="footerSection">
                        <h3>Navigation</h3>
                        <hr />
                        <Navmenu />
                    </div>

                    <div className="footerSection">
                        <h3>Follow us</h3>
                        <hr />
                        <p>Follow us on social media!</p>
                        <br />
                        <a href="#"><i class="fa-brands fa-facebook"></i></a>
                        <a href="#"><i class="fa-brands fa-x-twitter"></i></a>
                        <a href="#"><i class="fa-brands fa-youtube"></i></a>
                        <a href="#"><i class="fa-brands fa-bluesky"></i></a>
                    </div>
                </div>

        )
    }
}

export default Footer