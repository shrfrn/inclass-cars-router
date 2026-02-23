const Router = ReactRouterDOM.HashRouter
const { Routes, Route } = ReactRouterDOM

import { AppHeader } from './cmps/AppHeader.jsx'
import { UserMsg } from './cmps/UserMsg.jsx'
import { Home } from './pages/Home.jsx'
import { About } from './pages/About.jsx'
import { CarIndex } from './pages/CarIndex.jsx'
import { CarDetails } from './pages/CarDetails.jsx'
import { CarEdit } from './pages/CarEdit.jsx'

export function RootCmp() {
	return (
		<Router>
			<section className="app main-layout">
				<AppHeader />
                <UserMsg />
				<main>
					<Routes>
						<Route path="/" element={<Home />} />
						<Route path="/about" element={<About />} />
						<Route path="/car" element={<CarIndex />} />
						<Route path="/car/edit" element={<CarEdit />} />
						<Route path="/car/edit/:id" element={<CarEdit />} />
						<Route path="/car/:id" element={<CarDetails />} />
					</Routes>
				</main>
			</section>
		</Router>
	)
}
