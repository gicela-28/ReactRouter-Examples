import Navbar from "./Components/Navbar";
import { Routes, Route } from "react-router-dom";
import LayoutPublic from "./Layouts/LayoutPublic";
import Inicio from "./Pages/Inicio";
import Contacto from "./Pages/Contacto";
import Nosotros from "./Pages/Nosotros";
import Blog from "./Pages/Blog";
import NotFound from "./Pages/NotFound";
import BlogDetails from "./Pages/BlogDeails";

const App = () => {
	return (
		<>
			<Navbar />

			<Routes >
				<Route path="/" element={<LayoutPublic />}>
					<Route element={<Inicio />} index></Route>
					<Route
						element={<Contacto />}
						path="/contacto"
					></Route>
					<Route
						element={<Nosotros />}
						path="/Nosotros"
					></Route>
					<Route
						element={<Blog />}
						path="/Blog"
					></Route>
					<Route
						element={<BlogDetails />}
						path="/Blog/:id"
					></Route>
					<Route
						path="*"
						element={<NotFound />}
					></Route>
				</Route>
			</Routes>
		</>
	);
};

export default App;
