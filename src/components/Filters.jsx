// El orden de los importes debe ser:
// 1. react
import "react";
// 2. Librerías
import PropTypes from "prop-types";
// 3. Componentes
import FilterByName from "./FilterByName";
import FilterByCountry from "./FilterByCountry";
import FilterByRegions from "./FilterByRegions";
// 4. css si lo hay

const Filters = ({ updateName, updateCountry, updateRegion, name, country, regions, countries, uniqueRegions }) => {
    return (
        <section>
            <h2>Filtros</h2>

            <FilterByName
                name={name}
                updateName={updateName}
            />

            <FilterByCountry
                country={country}
                updateCountry={updateCountry}
                countries={countries}
            />

            <FilterByRegions
                regions={regions}
                updateRegion={updateRegion}
                uniqueRegions={uniqueRegions}
            />
        </section>
    )
}

export default Filters;

Filters.proptypes = {
    updateName: PropTypes.func.isRequired,
    updateCountry: PropTypes.func.isRequired,
    updateRegion: PropTypes.func.isRequired,
    name: PropTypes.string.isRequired,
    country: PropTypes.string.isRequired,
    regions: PropTypes.array.isRequired,
    countries: PropTypes.array.isRequired,
    uniqueRegions: PropTypes.array.isRequired

}