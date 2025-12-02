import { useState } from "react";

const Auth = () => {
	const [login, setLogin] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState(false);

	const handleSubmit = (e: React.FormEvent) => {
		if (login === "test" && password === "test") {
			window.localStorage.setItem("Authorised", "true");
		} else {
			e.preventDefault();
			setError(true);
		}
	};
	return (
		<form className="text-lg" onSubmit={handleSubmit}>
			<div className="mb-4">Войдите в аккаунт</div>
			<div className="flex flex-col gap-4 bg-[#171717] p-4 rounded-xl">
				<div className="flex flex-col">
					<div className="w-fit">Логин</div>
					<input
						type="text"
						value={login}
						onChange={(e) => setLogin(e.target.value)}
						className="bg-[#212121] rounded-lg px-2 border border-[#7070706f] outline-none focus:border-[#646cff] hover:border-[#646cff] transition-colors duration-150"
					/>
				</div>
				<div>
					<div className="w-fit">Пароль</div>
					<input
						type="text"
						value={password}
						onChange={(e) => setPassword(e.target.value)}
						className="bg-[#212121] rounded-lg px-2 border border-[#7070706f] outline-none focus:border-[#646cff] hover:border-[#646cff] transition-colors duration-150"
					/>
				</div>
				{error && <div className="text-red-400">Некорректные данные</div>}
				<button className="py-1 mt-2 " type="submit">
					Войти
				</button>
			</div>
		</form>
	);
};

export default Auth;
