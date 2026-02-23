const { useState, useEffect } = React

export function CarFilter({ filterBy, onSetFilterBy, onClearFilter }) {
	const [filterByToEdit, setFilterByToEdit] = useState(filterBy)

	useEffect(() => {
		onSetFilterBy(filterByToEdit)
	}, [filterByToEdit])

	useEffect(() => {
		setFilterByToEdit(filterBy)
	}, [filterBy])

	function handleChange(ev) {
		const { value, name, type } = ev.target
		console.log({ value, name, type })

		setFilterByToEdit(prev => ({ ...prev, [name]: type === 'text' ? value : +value }))
	}

	return <section className="car-filter">
        <p>Filter:</p>
        <input 
            onChange={ev => handleChange(ev)} 
            value={filterByToEdit.txt} 
            type="text" 
            name="txt" 
            placeholder="Vendor" />
            
        <input 
            onChange={ev => handleChange(ev)} 
            value={filterByToEdit.minSpeed || ''} 
            type="number" 
            name="minSpeed" 
            placeholder="Min. Speed" />

        <button onClick={onClearFilter}>Clear</button>
    </section>
}
