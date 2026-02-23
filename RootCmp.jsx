const Router = ReactRouterDOM.HashRouter
const { Routes, Route } = ReactRouterDOM

import { AppHeader } from './cmps/AppHeader.jsx'
import { Home } from './pages/Home.jsx'
import { About } from './pages/About.jsx'
import { CarIndex } from './pages/CarIndex.jsx'

export function RootCmp() {
	return (
		<section className="app main-layout">
			{/* <AppHeader page={page} onSetPage={setPage} /> */}
			<main>
				<Router>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<About />} />
						<Route path="/car" element={<CarIndex />} />
					</Routes>
				</Router>
			</main>
		</section>
	)
}
