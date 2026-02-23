export function CarPreview({ car }) {
    return <article className="car-preview">
        <h2>{car.vendor}</h2>
        <p>{car.maxSpeed}</p>
        <img src={`./assets/img/${car.vendor}.png`} alt="" />
    </article>
}