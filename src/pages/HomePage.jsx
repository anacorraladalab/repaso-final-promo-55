import { useState, useEffect } from "react";
import ls from "../services/localStorage";
import getUsers from "../services/api";
import Filters from "../components/Filters";
import UserList from "../components/UserList";

const HomePage = () => {
    // Estados:
    // Para guardar el nombre escrito por el usuario en el input
    const [name, setName ] = useState("");
    // Para guardar el país seleccionado por el usuario en el select
    const [country, setCountry] = useState("");
    // Para guardar las regiones seleccionadas por el usuario en los checkboxes
    // Éste será un array. Ej: ["Galicia", "Andalucía"]
    const [regions, setRegions] = useState([]);
    // Para guardar los usuarios que nos retorna el API
    // Lo inicializamos con los datos guardados en el localStorage si los hay
    const [users, setUsers] = useState(ls.get("users", []));

    // Como no tiene nada en el array de dependencias, solo se inicializará tras el primer renderizado
    // Es decir, tras recargar la página y se muestren los componentes
    useEffect(() => {
        // Si el array de usuarios esta vacío, llámamos a la API
        // Estará vacío si no están previamente guardados en el localStorage
        if (users.length === 0) {
            getUsers().then(data => {
                setUsers(data);
                // Tras obtener y guardar los datos en el estado, los guardamos en el localStorage
                ls.set("users", data);
            })
        }
    }, []);


    // Funciones:
    // Función que recibe el valor que guardaremos en el estado
    // Este valor tiene que estar "limpio", para no enviar el evento entero a través de los componentes
    // Esta función estará en el mismo componente donde esté el estado
    // Esta función la pasaremos como prop hasta el componente que tenga la función manejadora correspondiente
    // La invocaremos en ella
    const updateName = (value) => {
        setName(value);
    }

    const updateCountry = (value) => {
        setCountry(value);
    }

    const updateRegion = (value) => {
        // Si la región seleccionada por el usuario en el checkbox ya está incluida en el array, la eliminaremos
        if (regions.includes(value)) {
            const newRegions = regions.filter((region) => region !== value);
            setRegions(newRegions);

        } else {
            // Sino, la añadimos
            setRegions([...regions, value]);
        }
    }

    // Función para obtener los países a mostrar
    const getCountries = () => {
        // Creamos un nuevo array con los países que tengan los usuarios
        const countries = users.map(user => {
            return user.country;
        });
        // Como estos pueden estar repetidos, creamos un Set el cual elimina los duplicados
        const uniqueCountries = new Set(countries);
        // Hacemos una copia de este Set, para obtener un dato de tipo array
        const uniqueArray = [...uniqueCountries];
        // Lo retornamos para usar el array
        return uniqueArray;
    }

    const getRegions = () => {
        const userRegions = users.map(user => {
            return user.city;
        })
        const uniqueRegions = new Set(userRegions);
        const uniqueArray = [...uniqueRegions];
        return uniqueArray;
    }

    return (
        <>
            <header>
                <h1>Este es mi primer título creando una rama</h1>
            </header>
            <Filters
                updateName={updateName}
                updateCountry={updateCountry}
                updateRegion={updateRegion}
                name={name}
                country={country}
                regions={regions}
                countries={getCountries()}
                uniqueRegions={getRegions()}
            />

            <section>
                <h2>Lista de contactos</h2>
                <UserList
                    users={users}
                    name={name}
                    country={country}
                    regions={regions}
                />
            </section>
        </>
    )
}

export default HomePage;