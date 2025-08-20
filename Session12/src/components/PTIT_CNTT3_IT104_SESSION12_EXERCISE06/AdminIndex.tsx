import React from 'react'
import Header from './Header'
import Menu from './Menu'
import Main from './Main'
import Footer from './Footer'
import './style.css'

export default function AdminIndex() {
    return (
        <div className='container'>
            <Header></Header>
            <div className='content'>
                <Menu></Menu>
                <Main></Main>
            </div>
            <Footer></Footer>
        </div>
    )
}