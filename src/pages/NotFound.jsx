import { Link } from "react-router-dom"

function NotFound() {
  return (
    <>
    <center>
      
    <h1 className="mt-40 text-red-500 bg-black p-6 w-50"> Sorry, Page Not Found </h1>;
    <Link to="/" 
     className="text-blue-400 cursor-pointer">
     Go to Home
    </Link>
    </center>
    </>

  )
    
}

export default NotFound