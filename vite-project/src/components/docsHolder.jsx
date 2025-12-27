import { createElement } from "react";

export function createDocsHolder() {
	return createElement(
		"p",
		{ className: "read-the-docs" },
		"Click on the Vite and React logos to learn more"
	);
}
