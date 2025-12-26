function findKthFromEnd(head, num) {
	let slow = head;
	let fast = head;
	for (let i = 0; i < num; ++i) {
		if (fast === null) return null; // In case num is greater than the length of the list
		fast = fast.next;
	}
	while (fast !== null) {
		slow = slow.next;
		fast = fast.next;
	}
	return slow;
}
