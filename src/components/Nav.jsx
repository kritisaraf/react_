import {Link} from "react-router-dom"

function Nav(){
    return(
        <nav>
                <Link to = "/">Home</Link>
                {/* diff btwn link to and a href is only this that ink will not refresh the page while a href will reload the whole page */}
                <a href ="/"> Homee </a>
                <Link to = "/users/mrbeast">Mr Beast</Link>
                <Link to = "/users/kyliejenner">Kylie Jenner</Link>
                <Link to = "/users/imancodes">Iman</Link>
              </nav>
    )
}

export default Nav