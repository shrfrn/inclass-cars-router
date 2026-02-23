export function CarDetails({ car, setSelectedCar }) {
    return <section className="car-details">
        <h2>{car.vendor}</h2>
        <p>{car.maxSpeed}</p>
        <img src={`./assets/img/${car.vendor}.png`} alt="" />
        <button onClick={() => setSelectedCar(null)}>Back</button>
    </section>
}