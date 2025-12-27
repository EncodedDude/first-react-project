import { createElement } from "react";
import { useState } from "react";
import "./App.css";
import { createImgHolder } from "./components/imgHolder";
import { createTitleHolder } from "./components/titleHolder";
import { createCardHolder } from "./components/cardHolder";
import { createDocsHolder } from "./components/docsHolder";
import { createYearHolder } from "./components/yearHolder";

function App() {
	const [count, setCount] = useState(0);

	return createElement(
		"div",
		null,
		createImgHolder(),
		createTitleHolder(),
		createCardHolder(count, setCount),
		createDocsHolder(),
		createYearHolder()
	);
}

export default App;
