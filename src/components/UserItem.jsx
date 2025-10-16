import "react";
import PropTypes from "prop-types";

const UserItem = ({ user }) => {
    return (
        <>
            <img
                src={user.picture}
                alt={user.name}
            />
            <p>{user.name}</p>
            <p>{`${user.country} | ${user.gender}`}</p>
        </>
    )
}

export default UserItem;

UserItem.proptypes = {
    user: PropTypes.shape({
        name: PropTypes.string.isRequired,
        country: PropTypes.string.isRequired,
        gender: PropTypes.string.isRequired,
        picture: PropTypes.string.isRequired
    }).isRequired
}