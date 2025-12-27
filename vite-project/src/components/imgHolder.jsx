import { createElement } from "react";
import reactLogo from "../assets/react.svg";
import viteLogo from "/vite.svg";

export function createImgHolder() {
	return createElement(
		"div",
		null,
		createElement(
			"a",
			{
				href: "https://vite.dev",
				target: "_blank",
			},
			createElement("img", {
				src: viteLogo,
				className: "logo",
				alt: "Vite logo",
			})
		),
		createElement(
			"a",
			{
				href: "https://react.dev",
				target: "_blank",
			},
			createElement("img", {
				src: reactLogo,
				className: "logo react",
				alt: "React logo",
			})
		)
	);
}
