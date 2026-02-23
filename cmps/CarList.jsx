import { CarPreview } from '../cmps/CarPreview.jsx'

export function CarList({ cars, onRemoveCar, onSelectCar }) {
    return <section className="car-list">
        <ul>
            {cars.map(car => <li key={car.id}>
                <CarPreview car={car} />
                
                <div className="actions">
                    <button onClick={() => onSelectCar(car)} className="btn-details">Details</button>
                    <button onClick={() => onRemoveCar(car.id)} className="btn-remove">x</button>
                </div>
            </li>)}
        </ul>
    </section>
}