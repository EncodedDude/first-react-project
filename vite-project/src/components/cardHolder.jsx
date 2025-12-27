import { createElement } from "react";

export function createCardHolder(count, setCount) {
	return createElement(
		"div",
		{ className: "card" },
		createElement(
			"button",
			{ onClick: () => setCount((count) => count + 1) },
			`count is ${count}`
		),
		createElement(
			"p",
			null,
			"Edit ",
			createElement("code", null, "src/App.jsx"),
			" and save to test HMR"
		)
	);
}
