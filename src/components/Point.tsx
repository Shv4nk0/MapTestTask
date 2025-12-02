import React, {
	useEffect,
	useState,
	type Dispatch,
	type SetStateAction,
} from "react";
import type { city, cityModel } from "../types/types";

interface IPoint {
	item: city;
	setModel: Dispatch<SetStateAction<cityModel>>;
	model: city[];
	mapRef: React.RefObject<HTMLDivElement | null>;
}

const Point = ({ item, setModel, model, mapRef }: IPoint) => {
	const [dragging, setDragging] = useState(false);
	const [startPos, setStartPos] = useState<{ x: number; y: number } | null>(
		null
	);

	const updatePoint = (
		id: string,
		patch: { name?: string; amount?: number; x?: number; y?: number }
	) => {
		// в реальных условиях лучше добавить дебаунс
		setModel((prev) => {
			const newModel = prev.map((p) => (p.id === id ? { ...p, ...patch } : p));
			window.localStorage.setItem("model", JSON.stringify(newModel));
			return newModel;
		});
	};

	const removePoint = (id: string) => {
		const newModel = model.filter((p) => p.id !== id);
		setModel(newModel);
		window.localStorage.setItem("model", JSON.stringify(newModel));
	};

	useEffect(() => {
		const move = (e: MouseEvent) => {
			if (!mapRef?.current) return;

			if (startPos && !dragging) {
				const dx = Math.abs(e.clientX - startPos.x);
				const dy = Math.abs(e.clientY - startPos.y);

				if (dx < 3 && dy < 3) return;

				setDragging(true);
			}

			if (!dragging) return;

			const rect = mapRef.current.getBoundingClientRect();

			const newX = ((e.clientX - rect.left) / rect.width) * 100;
			const newY = ((e.clientY - rect.top) / rect.height) * 100;

			updatePoint(item.id, { x: newX, y: newY });
		};

		const up = () => {
			setDragging(false);
			setStartPos(null);
		};

		window.addEventListener("mousemove", move);
		window.addEventListener("mouseup", up);

		return () => {
			window.removeEventListener("mousemove", move);
			window.removeEventListener("mouseup", up);
		};
	}, [dragging, startPos]);

	return (
		<div
			key={item.id}
			onClick={(e) => {
				e.stopPropagation();
			}}
			onMouseDown={(e) => {
				setStartPos({ x: e.clientX, y: e.clientY });
			}}
			className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer  hover:z-50"
			style={{
				left: `${item.x}%`,
				top: `${item.y}%`,
			}}
		>
			<div className="relative group">
				<div className="w-3 h-3 bg-[#646cffed] rounded-full z-20" />
				<div className="absolute left-1 top-1 hidden group-hover:block hover:block bg-white text-black p-2 rounded shadow-md min-w-40 z-30 pointer-events-auto">
					<div className="font-bold">{item.name}</div>
					<div className="text-sm opacity-70 mb-2">
						количество: {item.amount}
					</div>

					<input
						className="border rounded px-1 w-full mb-1 text-black"
						value={item.name}
						onChange={(e) => updatePoint(item.id, { name: e.target.value })}
						onClick={(e) => e.stopPropagation()}
					/>
					<input
						className="border rounded px-1 w-full text-black"
						type="number"
						value={item.amount}
						onChange={(e) =>
							updatePoint(item.id, { amount: Number(e.target.value) })
						}
						onClick={(e) => e.stopPropagation()}
					/>

					<div
						className="text-white bg-red-500 border rounded-sm text-sm mt-3"
						onClick={(e) => {
							e.stopPropagation();
							removePoint(item.id);
						}}
					>
						удалить
					</div>
				</div>
			</div>
		</div>
	);
};

export default Point;
