function removeDuplicates(head) {
	let current = head;
	let runner = head;
	while (current) {
		while (runner.next) {
			if (current === runner) {
				current = current.next;
			} else runner = runner.next;
		}
		if (current.next) current = current.next;
	}
	return head;
}
