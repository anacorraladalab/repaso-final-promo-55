import "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import UserItem from "./UserItem";

const UserList = ({ users, name, country, regions }) => {
    return (
        <ul>
            {users
                // Filtramos para obtener los usuarios cuyos nombres incluyan la string que escriba el usuario en el buscador
                // Inicialmente será un string vacío, por lo que se mostrarán todos 
                .filter(user => user.name.toLowerCase().includes(name.toLowerCase()))
                // Filtramos para obtener los usuarios cuyo país sea el mismo que ha seleccionado el usuario en el select
                .filter(user => {
                    // Si no hay ningún país seleccionado, retornamos el usuario
                    if (country === "") {
                        return true;
                    } else {
                        return country === user.country;
                    }
                })
                // Filtramos para obtener los usuarios cuya ciudad esté incluida en el array de regiones
                .filter(user => {
                    if (regions.length === 0) {
                        return true;
                    } else {
                        return regions.includes(user.city);
                    }
                })
                .map(user => {
                    return (
                        <li key={user.id}>
                            {/* Usamos el componente Link para crear un enlace a la vista de detalle */}
                            <Link to={`/user/${user.id}`}>
                                <UserItem user={user} />
                            </Link>
                        </li>
                    )
            })}
        </ul>
    )
}

export default UserList;

UserList.proptypes = {
    users: PropTypes.array.isRequired,
    name: PropTypes.string.isRequired,
    country: PropTypes.string.isRequired,
    regions: PropTypes.array.isRequired
}