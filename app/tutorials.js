class Node {
  constructor(value) {
    this.val = value;
    this.next = null;
  }
}

class SinglyLinkedList {
  constructor() {
    this.head = null;
    this.tail = null;
    this.length = 0;
  }

  push(item) {
    if (this.head !== null) {
      this.tail = item;
    } else {
      this.head = item;
    }
    this.length + 1;
  }
}
