const { useState, useEffect } = React
const { useParams } = ReactRouter
const { Link } = ReactRouterDOM

import { carService } from '../services/car.service.js'

export function CarDetails() {
	const [car, setCar] = useState(null)
	const { id } = useParams()

	useEffect(() => {
		carService.get(id).then(car => setCar(car))
	}, [])

    if (!car) return <div className="loader">
        <img src="./assets/img/loader.svg" alt="A loader." />
    </div>

console.log(car)
	return (
		<section className="car-details">
			<h2>{car.vendor}</h2>
			<p>{car.maxSpeed}</p>
			<img src={`./assets/img/${car.vendor}.png`} alt="" />
			<Link to="/car"><button>Back</button></Link>
		</section>
	)
}
