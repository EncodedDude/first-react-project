import { createElement } from "react";

export function createYearHolder() {
	return createElement(
		"div",
		{ className: "current-year" },
		new Date().getFullYear()
	);
}
