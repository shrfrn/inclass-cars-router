const Router = ReactRouterDOM.HashRouter
const { Routes, Route } = ReactRouterDOM

const { useState } = React

import { AppHeader } from './cmps/AppHeader.jsx'
import { Home } from './pages/Home.jsx'
import { About } from './pages/About.jsx'
import { CarIndex } from './pages/CarIndex.jsx'

export function RootCmp() {
    const [page, setPage] = useState('cars')

    return <section className="app main-layout">
        <AppHeader page={page} onSetPage={setPage} />
        <main>
            {page === 'home' && <Home />}
            {page === 'about' && <About />}
            {page === 'cars' && <CarIndex />}
        </main>
    </section>
}