import "react";
import PropTypes from "prop-types";

const FilterByCountry = ({country, updateCountry, countries}) => {
    // Función manejadora
    // Debe estar siempre en el componente donde esté el elemento interactivo
    // En el cual pasamos la función a través del onChange
    // El elemento nos devuelve el evento, por el cual obtenemos el valor
    const handleChangeCountry = (ev) => {
        // Invocamos a la función que pasamos por props
        // Le pasamos el dato que queremos guardar en el estado correspondiente
        // Con esto, conseguimos enviar hacia arriba el dato, LIFTING
        updateCountry(ev.target.value);
    }

    return (
         <label htmlFor="country">
                País:
                <select name="country" id="country" value={country} onChange={handleChangeCountry}>
                    <option value="">Todos</option>
                    {countries.map((item, index) => {
                        // Mostramos una opción por cada uno de los países
                        return (
                            <option key={index} value={item}>{item}</option>
                        )
                    })}
                </select>
            </label>
    )
}

export default FilterByCountry;

FilterByCountry.proptypes = {
    country: PropTypes.string.isRequired,
    updateCountry: PropTypes.func.isRequired,
    countries: PropTypes.array.isRequired
}