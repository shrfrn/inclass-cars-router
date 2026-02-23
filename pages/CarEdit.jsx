import { carService } from '../services/car.service.js'

const { useState, useEffect } = React
const { useParams, useNavigate, Link } = ReactRouterDOM

export function CarEdit() {
	const [car, setCar] = useState(carService.getEmptyCar())

    const params = useParams()
    const navigate = useNavigate()

    useEffect(() => {
        if (params.id) {
            carService.get(params.id)
                .then(setCar)
        }
    }, [])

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

        <Link to="/car"><button type="button">Cancel</button></Link>
        <button>Save</button>
    </form>
}
