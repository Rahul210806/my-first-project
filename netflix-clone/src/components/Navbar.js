import React from 'react';
import './Navbar.css'; // Assuming you have a CSS file for Navbar styles

const Navbar = () => {
    return (
        <nav className="navbar">
            <div className="navbar-logo">Netflix Clone</div>
            <ul className="navbar-links">
                <li><a href="/">Home</a></li>
                <li><a href="/movies">Movies</a></li>
                <li><a href="/shows">Shows</a></li>
                <li><a href="/my-list">My List</a></li>
            </ul>
        </nav>
    );
};

export default Navbar;