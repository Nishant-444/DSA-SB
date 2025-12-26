function hasLoop(head) {
	let fast = head;
	let slow = head;

	while (slow !== fast) {
		slow = slow.next;
		fast = fast.next.next;
	}
	return slow;
}
