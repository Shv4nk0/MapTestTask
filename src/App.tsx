import { useEffect, useState } from "react";
import "./App.css";
import Auth from "./pages/Auth";
import Main from "./pages/Main";

function App() {
	const [authorised, setAuthorised] = useState<boolean>(
		!!window.localStorage.getItem("Authorised")
	);

	if (!authorised) return <Auth />;

	return (
		<>
			<div>
				<button
					className="p-2 absolute top-2 right-2 z-100"
					onClick={() => {
						setAuthorised(false);
						window.localStorage.removeItem("Authorised");
					}}
				>
					Выйти
				</button>
			</div>
			<Main />
		</>
	);
}

export default App;
