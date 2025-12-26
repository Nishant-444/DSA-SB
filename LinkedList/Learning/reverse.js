class Node {
	constructor(value) {
		this.value = value;
		this.next = null;
	}
}

class LinkedList {
	constructor(value) {
		const newNode = new Node(value);
		this.head = newNode;
		this.tail = this.head;
		this.length = 1;
	}

	reverse() {
		// swap head and tail
		let temp = this.head;
		this.head = this.tail;
		this.tail = temp;

		let next = temp.next;
		let prev = null;

		for (let i = 0; i < this.length; i++) {
			next = temp.next;
			temp.next = prev;
			prev = temp;
			temp = next;
		}
		return this;
	}
}

let myLL = new LinkedList(11);
console.log(myLL);

console.log(myLL.reverse());
