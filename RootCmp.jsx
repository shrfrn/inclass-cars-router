const Router = ReactRouterDOM.HashRouter
const { Routes, Route } = ReactRouterDOM

import { AppHeader } from './cmps/AppHeader.jsx'
import { Home } from './pages/Home.jsx'
import { About } from './pages/About.jsx'
import { CarIndex } from './pages/CarIndex.jsx'

export function RootCmp() {
	return (
		<Router>
			<section className="app main-layout">
				<AppHeader />
				<main>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<About />} />
						<Route path="/car" element={<CarIndex />} />
					</Routes>
				</main>
			</section>
		</Router>
	)
}
