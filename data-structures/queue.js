/*
CHALLENGE: Test Processing Queue
Difficulty: Easy

Implement a queue to manage automated test jobs.

REQUIREMENTS:
- enqueue(job): Add a job to the end of the queue.
- dequeue(): Remove and return the oldest job.
- peek(): Return the oldest job without removing it.
- isEmpty(): Return true if the queue is empty.
- size(): Return the number of jobs in the queue.
- Return null when dequeue() or peek() is called
  on an empty queue.

You may use a JavaScript array.
*/

const createQueue = () => {
  const queue = [];
  let head = 0;

  const isEmpty = () => {
    if (head >= queue.length) return true;
    return false;
  };

  return {
    enqueue: (job) => {
      queue.push(job);
    },

    dequeue: () => {
      // return queue.length === 0 ? null : queue.shift();

      if (isEmpty()) return null;
      head++;
      return queue[head - 1];
    },

    peek: () => {
      return isEmpty() ? null : queue[head];
    },

    // isEmpty: () => {
    //   return head >= queue.length;
    // },
    isEmpty: isEmpty,

    size: () => {
      return queue.length - head;
    },
  };
};

// TEST CASES
const testQueue = createQueue();

console.log(testQueue.isEmpty());
// Expected: true

testQueue.enqueue("Battery Test");
testQueue.enqueue("Display Test");
testQueue.enqueue("Network Test");

console.log(testQueue.size());
// Expected: 3

console.log(testQueue.peek());
// Expected: Battery Test

console.log(testQueue.dequeue());
// Expected: Battery Test

console.log(testQueue.size());
// Expected: 2

console.log(testQueue.dequeue());
// Expected: Display Test

console.log(testQueue.dequeue());
// Expected: Network Test

console.log(testQueue.dequeue());
// Expected: null

console.log(testQueue.peek());
// Expected: null

console.log(testQueue.isEmpty());
// Expected: true
/*
ANALYSIS:

Approach:
Implement a FIFO queue using an array.
Use push() to add jobs to the end.
Use shift() to remove and return the oldest job.
Use a closure to keep the queue private.

Data structure:
Array.

Time complexity:
enqueue: O(1) amortized
dequeue: O(n) due to shifting remaining elements
peek: O(1)
isEmpty: O(1)
size: O(1)

Space complexity: O(n)
The array stores n jobs.

Key takeaway:
A queue follows FIFO, while a stack follows LIFO.
An array-based queue is simple but shift() is expensive.
A linked list with head and tail pointers can support
both enqueue and dequeue in O(1) time.
*/
/*
ANALYSIS: WITH POINTER 

Approach:
Implement a FIFO queue using an array and a head pointer.
Instead of removing elements with shift(), increment
the head pointer after retrieving the oldest element.
Use a shared isEmpty() helper to avoid duplicate logic.

Data structure:
Array with a head pointer.

Time complexity:
enqueue: O(1) amortized
dequeue: O(1)
peek: O(1)
isEmpty: O(1)
size: O(1)

Space complexity: O(n)
Where n is the total number of jobs added,
including previously processed jobs.

Trade-off:
Faster dequeue operations but increased memory usage.
Processed elements remain in the underlying array.
Periodic cleanup can address this limitation.

Key takeaway:
Moving a pointer can be more efficient than
physically moving or removing array elements.
*/
