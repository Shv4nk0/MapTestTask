import { useEffect, useRef, useState } from "react";
import map from "../assets/tutzing.svg";
import type { city, cityModel } from "../types/types";
import Point from "../components/Point";
const Main = () => {
	const mapRef = useRef<HTMLDivElement>(null);
	const [model, setModel] = useState<cityModel>(
		JSON.parse(window.localStorage.getItem("model")!) || []
	);

	const fetchModel = () => {
		fetch("http://localhost:3001/items")
			.then((r) => r.json())
			.then((r) => {
				setModel(r);
				window.localStorage.setItem("model", JSON.stringify(r));
			});
	};

	useEffect(() => {
		if (!model.length) fetchModel();
	}, []);

	return (
		<>
			<div
				ref={mapRef}
				className="relative"
				onClick={(e) => {
					const rect = e.currentTarget.getBoundingClientRect();
					const x = ((e.clientX - rect.left) / rect.width) * 100;
					const y = ((e.clientY - rect.top) / rect.height) * 100;

					const newPoint: city = {
						name: "new",
						amount: 0,
						x,
						y,
						id: crypto.randomUUID(),
					};
					const newModel = [...model, newPoint];
					setModel(newModel as cityModel);
					window.localStorage.setItem("model", JSON.stringify(newModel));

					// На кейс обычной работы с CRUD сервером можно общаться по ресту
					// (Вариант выше сделан по ТЗ)

					// fetch("http://localhost:3001/items", {
					// 	method: "POST",
					// 	headers: { "Content-Type": "application/json" },
					// 	body: JSON.stringify(newPoint),
					// })
					// 	.then((r) => r.json())
					// 	.then((saved) => setModel((m) => [...m, saved]));
				}}
			>
				<img src={map} />
				{model.map((item) => (
					<Point
						item={item}
						setModel={setModel}
						model={model}
						mapRef={mapRef}
					/>
				))}
			</div>
			<button
				className="mt-2 p-2"
				onClick={() => {
					fetchModel();
				}}
			>
				Сбросить
			</button>
		</>
	);
};

export default Main;
