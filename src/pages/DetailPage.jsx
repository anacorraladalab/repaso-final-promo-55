import "react";
import { useParams, Link } from "react-router-dom";
import ls from "../services/localStorage";
import UserItem from "../components/UserItem";

const DetailPage = () => {
    // Obtenemos el id de la url
    // Éste parámetro de llamará igual que al crear la ruta
    // /user/:id
    const { id } = useParams();
    // Obtenemos los usuarios del localStorage
    const users = ls.get("users", []);
    // Buscamos el usuario que tenga el ID de la url
    const user = users.find(user => user.id === id);

    return (
        <>
            {/* Si existe el usuario en el localStorage y el ID es coincidente, se mostrará */}
            {user ? (
                <>
                    <UserItem user={user} />
                    <Link to="/">Volver</Link>
                </>
            ) : (
                <>
                    <p>Usuario no encontrado</p>
                    <Link to="/">Volver</Link>
                </>

            )}
        </>
    )
}

export default DetailPage;