const { useState, useEffect } = React

import { CarDetails } from './CarDetails.jsx'
import { CarList } from '../cmps/CarList.jsx'
import { CarFilter } from '../cmps/CarFilter.jsx'
import { carService } from '../services/car.service.js'
import { showErrorMsg, showSuccessMsg } from '../services/event-bus.service.js'

export function CarIndex() {
    const [ cars, setCars ] = useState(null)
    const [ selectedCar, setSelectedCar ] = useState(null)
    const [ filterBy, setFilterBy ] = useState(carService.getDefaultFilter())

    useEffect(() => {
        loadCars(filterBy)
    }, [filterBy])

    function loadCars() {
        carService.query(filterBy)
            .then(setCars)
    }

    function onRemoveCar(carId) {
        carService.remove(carId)
            .then(() => {
                setCars(prev => prev.filter(car => car.id !== carId))
                onClearFilter()
                showSuccessMsg(`Car ${carId} removed`)
            })
            .catch(err => showErrorMsg(`Couldn't remove ${carId} - ${err}`))
    }

    function onSelectCar(car) {
        setSelectedCar(car)
    }
    
	function onClearFilter() {
		setFilterBy(carService.getDefaultFilter())
	}

    if (!cars) return <div className="loader">
        <img src="./assets/img/loader.svg" alt="A loader." />
    </div>

    return <div className="car-index">
        {!selectedCar && 
            <React.Fragment>
                <CarFilter 
                    filterBy={filterBy} 
                    onSetFilterBy={setFilterBy} 
                    onClearFilter={onClearFilter}/>

                <CarList 
                    cars={cars} 
                    onRemoveCar={onRemoveCar}
                    onSelectCar={onSelectCar}/>
            </React.Fragment>}

        {selectedCar && 
            <CarDetails 
                car={selectedCar} 
                setSelectedCar={setSelectedCar}/>}
    </div>
}