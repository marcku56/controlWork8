import { NavLink } from 'react-router'
import { productTypes } from '../../constants.ts'

const TypesMenu = () => {
    return (
        <aside className="types-menu">
            <NavLink to="/">All</NavLink>

            {productTypes.map((type) => (
                <NavLink key={type.id} to={`/${type.id}`}>
                    {type.title}
                </NavLink>
            ))}
        </aside>
    )
}

export default TypesMenu