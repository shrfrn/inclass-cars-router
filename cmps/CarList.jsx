const { Link } = ReactRouterDOM
import { CarPreview } from '../cmps/CarPreview.jsx'

export function CarList({ cars, onRemoveCar, onSelectCar }) {
    return <section className="car-list">
        <ul>
            {cars.map(car => <li key={car.id}>
                <CarPreview car={car} />
                
                <div className="actions">
                    <Link to={`/car/${car.id}`}><button className="btn-details">Details</button></Link>
                    <Link to={`/car/edit/${car.id}`}><button className="btn-edit">Edit</button></Link>
                    <button onClick={() => onRemoveCar(car.id)} className="btn-remove">x</button>
                </div>
            </li>)}
        </ul>
    </section>
}