import { Link } from "react-router";
function NotFound() {
    return (
        <div>
            <h2>404 Not Found</h2>
            <Link to="/">Go Home</Link>
        </div>
    )
}
export default NotFound;