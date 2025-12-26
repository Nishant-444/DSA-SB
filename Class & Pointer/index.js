class Cookie {
	constructor() {
		this.color = "Not set";
	}

	setColor = (color) => {
		this.color = color;
	};

	getColor = () => {
		console.log(this.color);
	};
}
let cookie1 = new Cookie("green");
let cookie2 = new Cookie("blue");

cookie1.getColor();
