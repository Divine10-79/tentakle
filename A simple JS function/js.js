const btn = document.getElementById('changeTextBtn');
const para = document.getElementById('message');

btn.onclick = function() {
    para.textContent = 'Button was clicked!';
}
/*STEP 2: GETTING(RETRIEVING) ELEMENT AND PUTTING IT TO USE
In JS, variables are declared using the keyword 'var', the syntax is,
var variableName = value
example var Name = OKechukwu Divine
Variables can also be declared using 'let' and 'const'

let keyword is ususlly used in situation involving blocked statements like
ifelse or Whileloop statements.
const keyword is used for variables that are not actually varying, likke fixed
values, unlike 'var' keyword.

In this case,we used const because we dont need our values to vary or reused,

*Getting elements: In Js, elements are gotten using 
"document.getElementById()", without getting the element, you can't use it.
You have to get it and assign it to a variable, for actual usage.
In our code, we created two variables;
btn to hold element (<button>) and
para to hold element (<p>).

now we can manipulate the variables we created in place of our previous HTML
elements
*/

/* USING IN IT IN OUR FUNCTION
We added a click event to the button (btn.onclick)
Note: onclick is the click event
Now when the button is clicked we need an event to occur, in this case A 
change of text. Thats where the function comes in, we defined the para variable
inside the function, with a 'textContent' method, usuaslly to access the 
text in the paragraph, but in this case we inputed a new text.

This is how the code works
*/