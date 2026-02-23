const { useState, useEffect } = React
const { Link, useParams } = ReactRouterDOM

import { carService } from '../services/car.service.js'

export function CarDetails() {
	const [car, setCar] = useState(null)
	const params = useParams()

	useEffect(() => {
        setCar(null)
		carService.get(params.id)
            .then(car => setCar(car))
	}, [params.id])

    if (!car) return <div className="loader">
        <img src="./assets/img/loader.svg" alt="A loader." />
    </div>

	return (
		<section className="car-details">
			<h2>{car.vendor}</h2>
			<p>{car.maxSpeed}</p>
			<img src={`./assets/img/${car.vendor}.png`} alt="" />

			<nav>
                <Link to={`/car/${car.prevCarId}`}><button>Prev</button></Link>
                <Link to={`/car/${car.nextCarId}`}><button>Next</button></Link>
                <Link to="/car"><button>Back</button></Link>
            </nav>
		</section>
	)
}
