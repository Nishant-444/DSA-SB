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

	// O(n)
	set(index, value) {
		/* using get 
    let temp = this.get(index);
    if(temp){
      temp.value = value;
      return true;
    }
    return false;
    */
		if (index < 0 || index >= this.length) {
			return undefined;
		}
		let temp = this.head;
		for (let i = 0; i < index; i++) {
			temp = temp.next;
		}
		temp = value;
		return this;
	}
}

let myLL = new LinkedList(0);

console.log(myLL.set(0, 99));
console.log(myLL);
