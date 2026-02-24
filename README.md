1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll?

Ans: i. getElementById() selects one element by ID,
     ii. getElementsByClassName() selects multiple elements by class name,
	 iii. querySelector() returns the first matching element,
	 iv. querySelectorAll() returns all matching elements using CSS selectors.



2. How do you create and insert a new element into the DOM?

Ans: A new element is created using document.createElement(), content is added and then inserted into the page using methods like appendChild() or prepend().



3. What is Event Bubbling? And how does it work?

Ans: Event Bubbling is the process where an event starts from the target element and moves upward to its parent elements. For example, a button click event also triggers events on its parent elements.



4. What is Event Delegation in JavaScript? Why is it useful?

Ans: Event Delegation means adding an event listener to a parent element instead of multiple child elements. It improves performance and works for dynamically added elements.



5. What is the difference between preventDefault() and stopPropagation() methods?

Ans: i. preventDefault() stops the browser's default action like opening a link or submitting a form,
     ii. stopPropagation() stops the event from moving to parent elements.