import { carService } from '../services/car.service.js'

const { useState } = React
const { useNavigate } = ReactRouterDOM

export function CarEdit() {
	const [car, setCar] = useState(carService.getEmptyCar())

    const navigate = useNavigate()

    function handleChange({ target }) {
        const { type, name, value } = target

        setCar(prev => 
            ({...prev, [name]: type === 'text' ? value : +value }))
    }

    function onSave(ev) {
        ev.preventDefault()

        carService.save(car)
            .then(() => navigate('/car'))
    }

    return <form onSubmit={onSave} className="car-edit">
        <label htmlFor="vendor">vendor:</label>  
        <input 
            type="text" 
            name="vendor"
            id="vendor"
            placeholder="vendor"
            value={car.vendor}
            onChange={handleChange}/>
            
        <label htmlFor="vendor">max. speed:</label>  
        <input 
            type="number" 
            name="maxSpeed"
            id="maxSpeed"
            placeholder="maxSpeed"
            value={car.maxSpeed || ''}
            onChange={handleChange}/>

        <button>Save</button>
    </form>
}
