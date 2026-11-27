//your JS code here. If required.
document.addEventListener("DOMContentLoaded", () => {
	const player1Input = document.getElementById("player-1");
	const player2Input = document.getElementById("player-2");
	const submitBtn = document.getElementById("submit");
	const setupDiv = document.getElementById("setup");
	const gameDiv = document.getElementById("game");
	const messageDiv = document.querySelector(".message");
	const cells = document.querySelectorAll(".cell");

	let player1 = "";
	let player2 = "";
	let currentPlayer = 1; // 1 -> 'x', 2 -> 'o'
	let boardState = Array(9).fill("");
	let gameActive = false;

	const winPatterns = [
		[0, 1, 2],
		[3, 4, 5],
		[6, 7, 8],
		[0, 3, 6],
		[1, 4, 7],
		[2, 5, 8],
		[0, 4, 8],
		[2, 4, 6],
	];

	submitBtn.addEventListener("click", () => {
		const p1 = player1Input.value.trim();
		const p2 = player2Input.value.trim();

		if (!p1 || !p2) return;

		player1 = p1;
		player2 = p2;
		currentPlayer = 1;
		boardState = Array(9).fill("");
		gameActive = true;

		cells.forEach((cell) => {
			cell.textContent = "";
			cell.classList.remove("winner");
		});

		setupDiv.classList.add("hidden");
		gameDiv.classList.remove("hidden");
		messageDiv.textContent = `${player1}, you're up`;
	});

	cells.forEach((cell) => {
		cell.addEventListener("click", () => {
			if (!gameActive) return;

			const index = Number(cell.id) - 1;
			if (boardState[index] !== "") return;

			const symbol = currentPlayer === 1 ? "x" : "o";
			const activeName = currentPlayer === 1 ? player1 : player2;

			boardState[index] = symbol;
			cell.textContent = symbol;

			const winningCombo = winPatterns.find(([a, b, c]) => {
				return (
					boardState[a] !== "" &&
					boardState[a] === boardState[b] &&
					boardState[a] === boardState[c]
				);
			});

			if (winningCombo) {
				gameActive = false;
				winningCombo.forEach((idx) => {
					document.getElementById(String(idx + 1)).classList.add("winner");
				});
				messageDiv.textContent = `${activeName}, congratulations you won!`;
				return;
			}

			if (!boardState.includes("")) {
				gameActive = false;
				messageDiv.textContent = "It's a draw!";
				return;
			}

			currentPlayer = currentPlayer === 1 ? 2 : 1;
			const nextName = currentPlayer === 1 ? player1 : player2;
			messageDiv.textContent = `${nextName}, you're up`;
		});
	});
});