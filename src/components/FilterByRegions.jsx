import "react";
import PropTypes from "prop-types";

const FilterByRegions = ({ regions, updateRegion, uniqueRegions }) => {
    // Función manejadora
    // Debe estar siempre en el componente donde esté el elemento interactivo
    // En el cual pasamos la función a través del onChange
    // El elemento nos devuelve el evento, por el cual obtenemos el valor
    const handleCheckRegion = (ev) => {
        // Invocamos a la función que pasamos por props
        // Le pasamos el dato que queremos guardar en el estado correspondiente
        // Con esto, conseguimos enviar hacia arriba el dato, LIFTING
        updateRegion(ev.target.value);
    }

    return (
        <>
            <p>Regiones:</p>

            {uniqueRegions.map((item, index) => {
                // Mostramos un checkbox por cada una de las regiones
                return (
                    <label htmlFor={item} key={index}>
                        {item}
                    <input 
                        type="checkbox"
                        name={item}
                        id={item}
                        value={item}
                        checked={regions.includes(item)}
                        onChange={handleCheckRegion}
                    />
                    </label>
                )
            })}
        </>
    )
}

export default FilterByRegions;

FilterByRegions.proptypes = {
    regions: PropTypes.array.isRequired,
    updateRegion: PropTypes.func.isRequired,
    uniqueRegions: PropTypes.array.isRequired
}