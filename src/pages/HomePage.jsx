import { Link } from "react-router-dom";
import { ROUTES } from "./const";

export default function Homepage() {
  return (
    <>
     <h1>わたのQuiz App</h1>
     <Link to={ROUTES.QUIZ} >Start</Link>
    </>
  )
}
