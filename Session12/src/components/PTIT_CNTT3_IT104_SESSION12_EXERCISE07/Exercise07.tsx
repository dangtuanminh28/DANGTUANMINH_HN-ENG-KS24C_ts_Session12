import React from "react";
import "./Exercise07.css";

import Header from "./Header";
import Navbar from "./Navbar";
import Menu from "./Menu";
import UserLayout from "./UserLayout";
import Main from "./Main";

export default function Exercise07() {
    return (
        <div className="container">
            <Header />
            <Navbar />
            <div className="content">
                <Menu />
                <Main />
                <UserLayout />
            </div>
        </div>
    );
}