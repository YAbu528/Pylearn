
// Extra guided practice for the first five foundation lessons.
// These are optional, ungraded tasks: they do not award XP or alter saved progress.
const foundationPractice = {
  0: [
    {title:"Update a score",prompt:"Create score = 10, add 5 to it, then print the updated score.",starter:"score = 10\n# Update the score below\n\nprint(score)",solution:"score = 10\nscore = score + 5\nprint(score)",hint:"Assign score + 5 back to the score variable."},
    {title:"Build a short introduction",prompt:"Store your name and a favorite subject in two variables. Print one sentence using both.",starter:'name = "Alex"\nsubject = "Science"\n# Write your print() line below\n',solution:'name = "Alex"\nsubject = "Science"\nprint("My name is", name, "and I like", subject)',hint:"print() can display several comma-separated values."},
    {title:"Predict a variable change",prompt:"Before running the code, predict the final value of total. Then try it in the playground.",starter:"total = 4\ntotal = total + 3\ntotal = total * 2\nprint(total)",solution:"total = 14",hint:"Follow each assignment in order: first add, then multiply."}
  ],
  1: [
    {title:"Convert text to a number",prompt:"Convert the text value price_text into a float, then print the number plus 2.",starter:'price_text = "12.5"\n# Convert and calculate\n',solution:'price_text = "12.5"\nprice = float(price_text)\nprint(price + 2)',hint:"Use float(price_text) to convert decimal text."},
    {title:"Check the types",prompt:"Create a string, an integer, and a float. Print type() for each one.",starter:'city = "Addis Ababa"\npopulation = 500\naverage = 2.5\n',solution:'city = "Addis Ababa"\npopulation = 500\naverage = 2.5\nprint(type(city))\nprint(type(population))\nprint(type(average))',hint:"Call type(variable) inside print()."},
    {title:"Fix the type mismatch",prompt:"Fix the program so it prints 18 instead of joining text and a number.",starter:'age_text = "17"\nprint(age_text + 1)',solution:'age_text = "17"\nage = int(age_text)\nprint(age + 1)',hint:"Convert the numeric text with int() before adding."}
  ],
  2: [
    {title:"Calculate a remainder",prompt:"Use the remainder operator to print the remainder when 23 is divided by 5.",starter:"number = 23\ndivisor = 5\n# Calculate the remainder\n",solution:"number = 23\ndivisor = 5\nprint(number % divisor)",hint:"The % operator gives the remainder."},
    {title:"Make a simple calculator",prompt:"Read two whole numbers using input(), add them, and print the result. The playground's Program Input accepts one number per line.",starter:'first = int(input("First number: "))\nsecond = int(input("Second number: "))\n# Print their sum\n',solution:'first = int(input("First number: "))\nsecond = int(input("Second number: "))\nprint(first + second)',hint:"Convert each input with int(), then add the variables."},
    {title:"Explore division",prompt:"Print the results of 17 / 5, 17 // 5, and 17 % 5 on separate lines.",starter:"number = 17\ndivisor = 5\n",solution:"number = 17\ndivisor = 5\nprint(number / divisor)\nprint(number // divisor)\nprint(number % divisor)",hint:"/, //, and % mean division, floor division, and remainder."}
  ],
  3: [
    {title:"Check a pass mark",prompt:"If score is at least 50, print Passed. Otherwise print Keep practicing.",starter:"score = 46\n# Add your if/else here\n",solution:'score = 46\nif score >= 50:\n    print("Passed")\nelse:\n    print("Keep practicing")',hint:"Use if score >= 50: and an indented else block."},
    {title:"Combine two rules",prompt:"Print Eligible only when age is at least 15 AND has_permission is True.",starter:"age = 16\nhas_permission = True\n",solution:'age = 16\nhas_permission = True\nif age >= 15 and has_permission:\n    print("Eligible")\nelse:\n    print("Not eligible")',hint:"The and operator requires both conditions to be true."},
    {title:"Choose a category",prompt:"Print Small for numbers below 10, Medium for numbers from 10 to 19, and Large for 20 or more.",starter:"number = 14\n",solution:'number = 14\nif number < 10:\n    print("Small")\nelif number < 20:\n    print("Medium")\nelse:\n    print("Large")',hint:"Check the smaller range first with if, then use elif and else."}
  ],
  4: [
    {title:"Count by twos",prompt:"Use a for loop and range() to print 2, 4, 6, 8, and 10.",starter:"# Write your loop below\n",solution:"for number in range(2, 11, 2):\n    print(number)",hint:"range(start, stop, step) can count by twos."},
    {title:"Add numbers with a loop",prompt:"Use a loop to calculate the total of the numbers from 1 through 5, then print the total.",starter:"total = 0\n# Add your loop below\nprint(total)",solution:"total = 0\nfor number in range(1, 6):\n    total += number\nprint(total)",hint:"Start total at 0 and add each number inside the loop."},
    {title:"Repeat until finished",prompt:"Use a while loop to print 3, 2, 1, then print Go!",starter:"count = 3\n",solution:'count = 3\nwhile count > 0:\n    print(count)\n    count -= 1\nprint("Go!")',hint:"Decrease count by 1 each time so the condition eventually becomes false."}
  ]
};

const lessons = [
{
 title:"Python Basics: variables & print()", short:"Variables & print()", level:"BEGINNER",
 intro:"Learn how Python stores information and displays results with variables and print().",
 idea:"A variable is a name that refers to a value. Assignment uses = to put a value into that name.",
 analogy:"Imagine labeled boxes. The label is the variable name and the thing inside the box is the value.",
 code:'name = "Python"\nprint(name)\nprint("Hello!")',
 objectives:["Create and update variables","Use strings and numbers as values","Display information with print()"],
 quiz:{q:"Which line correctly creates a variable called age?", options:['age == 15','age = 15','15 = age'], answer:1, explain:"A single = assigns the value on the right to the name on the left."},
 challenge:{mode:"code",title:"Create a greeting", prompt:'Create a variable called name containing a name, then print "Hello, " followed by the name.', hint:'Use name = "..." and print().', solution:'name = "Python"\nprint("Hello, " + name)', starter:""}
},
{
 title:"Data Types: strings, integers & floats", short:"Data types", level:"BEGINNER",
 intro:"Python values come in different types. Understanding the type helps you know what operations make sense.",
 idea:"Strings are text, integers are whole numbers, and floats are numbers with decimal parts. You can inspect a value with type().",
 analogy:"Think of types like different containers: a text container, a whole-number container and a decimal-number container.",
 code:'name = "Python"\nage = 14\nheight = 1.72\nprint(type(name))\nprint(type(age))\nprint(type(height))',
 objectives:["Recognize str, int and float","Use type() to inspect a value","Choose an appropriate type for simple data"],
 quiz:{q:"What type is 3.14?", options:["str","int","float"], answer:2, explain:"3.14 has a decimal part, so Python treats it as a float."},
 challenge:{mode:"code",title:"Store three types", prompt:"Create name as text, age as a whole number and height as a decimal. Print all three.", hint:"Use quotes for text and no quotes for numbers.", solution:'name = "Alex"\nage = 15\nheight = 1.70\nprint(name, age, height)', starter:""}
},
{
 title:"Operators & input()", short:"Operators & input", level:"BEGINNER",
 intro:"Use arithmetic operators to calculate values and input() to receive text from a user.",
 idea:"Python supports +, -, *, /, //, %, and **. input() returns what the user typed as a string.",
 analogy:"Operators are tools in a toolbox: + combines, * repeats or multiplies, / divides, and % finds a remainder.",
 code:'name = input("Your name: ")\nage = int(input("Your age: "))\nprint("Hello", name)\nprint("Next year:", age + 1)',
 objectives:["Use common arithmetic operators","Read text with input()","Convert numeric text with int()"],
 quiz:{q:"What does int(input()) usually do?", options:["Turns user input into an integer","Prints an integer automatically","Creates a list"], answer:0, explain:"input() gives text; int() converts numeric text into an integer."},
 challenge:{mode:"predict",title:"Predict the output", prompt:"What will this program print?", hint:"Follow the variable value step by step.", solution:"16", starter:"age = 15\nprint(age + 1)"}
},
{
 title:"Conditions: if, elif & else", short:"if / elif / else", level:"BEGINNER",
 intro:"Conditions let your program make decisions based on whether an expression is true or false.",
 idea:"Python checks the condition after if. If it is false, elif or else can provide another path.",
 analogy:"It is like a decision gate: if the rule is true, walk through that door; otherwise choose another door.",
 code:'score = 72\nif score >= 50:\n    print("Passed!")\nelse:\n    print("Try again.")',
 objectives:["Write an if statement","Compare values with >, <, >=, <= and ==","Use else and elif for alternative paths"],
 quiz:{q:"Which operator checks whether two values are equal?", options:["=","==","!="], answer:1, explain:"= assigns a value; == compares two values."},
 challenge:{mode:"debug",title:"Fix the broken code", prompt:"Fix the syntax and indentation errors so the program prints Passed.", hint:"The if line needs a colon, and the print line must be indented.", solution:'score = 65\nif score >= 50:\n    print("Passed")\nelse:\n    print("Failed")', starter:'score = 65\nif score >= 50\nprint("Passed")'}
},
{
 title:"Loops: for & while", short:"for & while", level:"BEGINNER",
 intro:"Loops repeat instructions so you do not have to write the same code again and again.",
 idea:"A for loop is great for repeating over a sequence or range. A while loop continues while a condition stays true.",
 analogy:"A loop is an automatic worker: give it a rule and it keeps doing the task until the rule says stop.",
 code:'for number in range(1, 6):\n    print(number)\n\ncount = 3\nwhile count > 0:\n    print(count)\n    count -= 1',
 objectives:["Use range() with for","Understand repeated execution","Create a simple while loop"],
 quiz:{q:"How many values does range(1, 5) produce?", options:["4","5","6"], answer:0, explain:"It starts at 1 and stops before 5: 1, 2, 3, 4."},
 challenge:{mode:"code",title:"Count to five", prompt:"Use a for loop with range() to print the numbers 1 through 5.", hint:"Remember that range(1, 6) stops before 6.", solution:"for number in range(1, 6):\n    print(number)", starter:""}
},
{
 title:"Functions: reusable code", short:"Functions", level:"BEGINNER",
 intro:"Functions package instructions into reusable blocks. They can accept arguments and return values.",
 idea:"Use def to define a function. Parameters are inputs, and return sends a result back to the caller.",
 analogy:"A function is like a machine: put something in, let the machine follow its recipe, and get a result out.",
 code:'def greet(name):\n    return f"Hello, {name}!"\n\nmessage = greet("Python")\nprint(message)',
 objectives:["Define a function with def","Pass arguments to a function","Return and use a result"],
 quiz:{q:"Which keyword sends a result back from a function?", options:["send","return","give"], answer:1, explain:"return ends the function and sends a value back to the caller."},
 challenge:{mode:"code",title:"Double a number", prompt:"Write a function double(number) that returns number * 2, then print double(6).", hint:"Define the function, use return, then call it.", solution:"def double(number):\n    return number * 2\n\nprint(double(6))", starter:""}
},
{
 title:"Lists & dictionaries", short:"Lists & dictionaries", level:"INTERMEDIATE",
 intro:"Collections let you store multiple related values and work with them using indexes, keys and loops.",
 idea:"Lists are ordered collections accessed by position. Dictionaries store key-value pairs and are useful for structured information.",
 analogy:"A list is like numbered lockers. A dictionary is like labeled drawers where each label points to a value.",
 code:'fruits = ["apple", "banana", "mango"]\nprint(fruits[0])\n\nstudent = {"name": "Mika", "score": 92}\nprint(student["name"])\nprint(student["score"])',
 objectives:["Create and index a list","Create and read dictionary key-value pairs","Loop through a collection"],
 quiz:{q:"How do you access the first item of a list called items?", options:["items[1]","items[0]","items.first"], answer:1, explain:"Python lists use zero-based indexing, so the first item is at index 0."},
 challenge:{mode:"mcq",title:"Choose the right tool", prompt:"Which Python expression correctly adds all values in numbers = [2, 4, 6]?", hint:"Look for the built-in function designed to total numeric values.", options:["len(numbers)","sum(numbers)","add(numbers)"], answer:1, solution:"sum(numbers)", starter:""}
},
{
 title:"Errors & modules", short:"Errors & modules", level:"INTERMEDIATE",
 intro:"Real programs encounter errors. Learn to read common errors and organize code with modules.",
 idea:"Exceptions describe problems during execution. import lets you use functionality from Python modules such as math.",
 analogy:"An error message is a mechanic's note: it tells you where the machine had trouble and often gives a clue about why.",
 code:'import math\n\ntry:\n    number = float("25")\n    print(math.sqrt(number))\nexcept ValueError:\n    print("That was not a valid number.")',
 objectives:["Recognize common error messages","Use import to access a module","Handle a simple exception with try/except"],
 quiz:{q:"Which keyword imports a module?", options:["include","import","module"], answer:1, explain:"Python uses import followed by the module name."},
 challenge:{mode:"code",title:"Use math", prompt:"Import math and print the square root of 49 using math.sqrt().", hint:"The result should be 7.0.", solution:"import math\nprint(math.sqrt(49))", starter:""}
},

{
 title:"String Skills", short:"Strings & text", level:"INTERMEDIATE",
 intro:"Work with text using indexing, slicing, methods and formatted strings.",
 idea:"Strings are sequences of characters. You can inspect parts of them, change their presentation with methods, and build readable messages with f-strings.",
 analogy:"A string is like a row of letters on a strip of paper: you can point to a position, cut out a section, or transform the text.",
 code:'text = "Python is fun"\nprint(text[0])\nprint(text[0:6])\nprint(text.upper())\nname = "Alex"\nprint(f"Hello, {name}!")',
 objectives:["Index and slice strings","Use common string methods","Build messages with f-strings"],
 quiz:{q:"What does text[0:3] return for text = \"Python\"?", options:["Pyt","Pyth","yth"], answer:0, explain:"Slicing starts at index 0 and stops before index 3, so the result is Pyt."},
 challenge:{mode:"fill",title:"Fill the missing line", prompt:"Complete the missing line so the program prints Hello, Alex! using the existing name variable.", hint:"An f-string can place a variable inside curly braces.", solution:'name = "Alex"\nprint(f"Hello, {name}!")', starter:'name = "Alex"\n{{answer}}\n', fillAnswer:'print(f"Hello, {name}!")'}
},
{
 title:"Tuples & sets", short:"Tuples & sets", level:"INTERMEDIATE",
 intro:"Learn two useful collection types: tuples for fixed ordered data and sets for unique values.",
 idea:"Tuples are ordered and immutable. Sets store unique values and are useful when duplicates should disappear.",
 analogy:"A tuple is like a sealed row of labeled seats that should not be rearranged; a set is like a basket that keeps one copy of each item.",
 code:'point = (10, 20)\nprint(point[0])\n\ncolors = {"red", "blue", "red"}\nprint(colors)',
 objectives:["Create and index tuples","Understand that tuples are immutable","Create sets and remove duplicate values"],
 quiz:{q:"Which collection automatically keeps only unique values?", options:["list","set","tuple"], answer:1, explain:"A set stores unique elements, so duplicate values are removed."},
 challenge:{mode:"code",title:"Remove duplicates", prompt:"Create values = {1, 2, 2, 3} and print the set. It should contain only 1, 2 and 3.", hint:"Use curly braces to create a set.", solution:"values = {1, 2, 2, 3}\nprint(values)", starter:""}
},
{
 title:"Comprehensions", short:"List comprehensions", level:"INTERMEDIATE",
 intro:"Build lists compactly by combining a loop and an expression in one readable line.",
 idea:"A list comprehension creates a new list by applying an expression to each item in an iterable, optionally with a condition.",
 analogy:"Instead of telling a worker every tiny step, a comprehension gives the worker one recipe: take each item, transform it, and collect the results.",
 code:'squares = [number * number for number in range(1, 6)]\nprint(squares)\nevens = [n for n in range(1, 11) if n % 2 == 0]\nprint(evens)',
 objectives:["Read a basic list comprehension","Create transformed lists","Add a condition to a comprehension"],
 quiz:{q:"What does [x * 2 for x in range(3)] produce?", options:["[0, 2, 4]","[2, 4, 6]","[0, 1, 2]"], answer:0, explain:"range(3) gives 0, 1, 2, and each value is multiplied by 2."},
 challenge:{mode:"debug",title:"Debug the list", prompt:"Fix the code so it creates the five square numbers and prints the list.", hint:"The range should reach 5, and the list comprehension needs a closing bracket.", solution:"squares = [n * n for n in range(1, 6)]\nprint(squares)", starter:"squares = [n * n for n in range(1, 5)\nprint(squares)"}
},
{
 title:"File handling", short:"Read & write files", level:"INTERMEDIATE",
 intro:"Learn how Python reads from and writes to text files using with open().",
 idea:"The open() function gives your program access to a file. Using with closes the file automatically when the block finishes.",
 analogy:"Opening a file is like checking a notebook out of a library: use it, then return it properly when you are done.",
 code:'with open("notes.txt", "w") as file:\n    file.write("Python is useful!\n")\n\nwith open("notes.txt", "r") as file:\n    content = file.read()\nprint(content)',
 objectives:["Open files safely with with","Write text to a file","Read text from a file"],
 quiz:{q:"Which mode opens a file for writing and replaces its old contents?", options:["r","w","a"], answer:1, explain:"w means write mode and creates or replaces the file."},
 challenge:{mode:"code",title:"Write a note", prompt:"Use with open(\"note.txt\", \"w\") to write the text \"Hello Python\" to a file.", hint:"Call file.write(\"Hello Python\").", solution:'with open("note.txt", "w") as file:\n    file.write("Hello Python")', starter:""}
},
{
 title:"Object-oriented Python", short:"Classes & objects", level:"INTERMEDIATE",
 intro:"Learn the basics of classes and objects so you can model related data and behavior together.",
 idea:"A class is a blueprint. An object is an instance created from that blueprint. Methods are functions defined inside a class.",
 analogy:"A class is a cookie cutter and an object is a cookie made from it. You can make many objects from one class design.",
 code:'class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        return f"{self.name} says woof!"\n\ndog = Dog("Max")\nprint(dog.bark())',
 objectives:["Define a simple class","Create objects from a class","Use self and instance methods"],
 quiz:{q:"What is an object created from a class?", options:["An instance","A module","A loop"], answer:0, explain:"An object is an instance of a class."},
 challenge:{mode:"code",title:"Create a Person", prompt:"Define a Person class with __init__(self, name) storing self.name, create Person(\"Alex\"), and print the name.", hint:"Store the argument with self.name = name, then access person.name.", solution:'class Person:\n    def __init__(self, name):\n        self.name = name\n\nperson = Person("Alex")\nprint(person.name)', starter:""}
},
{
 title:"APIs & JSON", short:"APIs & JSON", level:"INTERMEDIATE",
 intro:"Learn how programs exchange structured data using JSON and HTTP APIs.",
 idea:"An API lets one program request data or actions from another service. JSON is a common text format for structured data such as objects and lists.",
 analogy:"An API is like a waiter carrying a request to the kitchen and bringing back the result. JSON is the organized order slip.",
 code:'import json\ndata = json.loads(\'{"name":"Python","version":3}\')\nprint(data["name"])\nprint(data["version"])',
 objectives:["Understand what an API provides","Parse JSON with json.loads()","Read values from JSON data"],
 quiz:{q:"Which Python module can parse JSON text?", options:["json","api","http"], answer:0, explain:"Python's built-in json module provides functions such as json.loads()."},
 challenge:{mode:"predict",title:"Predict the JSON value", prompt:"What value will this program print?", hint:"json.loads turns the JSON text into a Python dictionary.", solution:"95", starter:`import json\ndata = json.loads('{"score": 95}')\nprint(data["score"])`}
}

];


// Detailed lesson guidance used by the "Step by step", "Common mistakes",
// and "Quick recap" panels. Keep one entry for each lesson above.
const deepData = [
  {
    steps:[
      ["1","Give a value a name","Write a clear variable name, then use = to assign a value: score = 10. The name now refers to the value 10."],
      ["2","Display the value","print(score) asks Python to display the current value stored under score. It does not change the variable."],
      ["3","Update the value","score = score + 5 means: read the old score (10), add 5, then store the result (15) back in score."],
      ["4","Use the updated value","After that assignment, print(score) displays 15. Later lines see the new value, not the old one."],
      ["5","Keep text and numbers clear","Text needs quotation marks, such as name = \"Mika\". A number such as age = 15 does not need quotes."]
    ],
    mistakes:[
      ["Using == when assigning","Use one = to assign a value. Two equals signs (==) ask whether two values are equal."],
      ["Forgetting quotes around text","name = Mika makes Python look for a variable named Mika. Write name = \"Mika\" for text."],
      ["Thinking assignment is an equation","score = score + 5 is an instruction to update a value, not a claim that both sides are mathematically equal."],
      ["Changing capitalization","Python treats score, Score, and SCORE as three different names."]
    ],
    recap:"A variable is a name connected to a value. = assigns or updates that value, and print() displays it. When you assign to the same variable again, the new value replaces the old one."
  },
  {
    steps:[
      ["1","Read the value, not just how it looks","\"17\" is a string (text), while 17 is an integer. They may look similar on screen, but Python treats them differently."],
      ["2","Recognize the three common types","str stores text, int stores whole numbers, and float stores numbers with decimal parts."],
      ["3","Use quotes for strings","city = \"Addis Ababa\" is text. The quotation marks tell Python to treat the characters as a string."],
      ["4","Inspect a value with type()","type(age) reports the kind of value stored in age. For example, type(17) is int and type(17.0) is float."],
      ["5","Convert when the operation needs it","int(\"17\") converts numeric text to 17. float(\"2.5\") converts numeric text to 2.5. The text must contain a valid number."],
      ["6","Choose the type that matches the task","Use a string for a name, an integer for a whole-number count, and a float when a decimal value is useful."]
    ],
    mistakes:[
      ["Putting a number in quotes by accident","\"15\" is text, not an integer. Convert it with int() before integer arithmetic."],
      ["Expecting int() to keep a decimal part","int(4.8) becomes 4. Use float() when you need to keep the decimal value."],
      ["Confusing a value with its type","17 is the value; int is its type. type(17) lets you inspect the type."],
      ["Trying to convert ordinary words into numbers","int(\"hello\") cannot work because \"hello\" does not represent a whole number."]
    ],
    recap:"str is for text, int is for whole numbers, and float is for decimal numbers. Use type() to inspect a value and int() or float() to convert valid numeric text."
  },
  {
    steps:[
      ["1","Choose the operation","Use + to add, - to subtract, * to multiply, / for division, // for floor division, % for a remainder, and ** for a power."],
      ["2","Follow the order of calculation","Parentheses are handled first, then powers, then multiplication/division, then addition/subtraction. Use parentheses when you want to make the order obvious."],
      ["3","Read input from the user","input(\"Your age: \") displays a prompt and waits for typing. Whatever the user types is returned as a string."],
      ["4","Convert before doing number work","age_text = input(...) gives text. age = int(age_text) converts valid whole-number text so age + 1 performs addition."],
      ["5","Store and use the result","next_age = age + 1 calculates a new value. print(next_age) displays it; the calculation itself does not ask the user for more input."],
      ["6","Compare the division operators","For 17 and 5, 17 / 5 is 3.4, 17 // 5 is 3, and 17 % 5 is 2."]
    ],
    mistakes:[
      ["Assuming input() returns a number","input() always returns text. Convert it with int() or float() before numeric calculations."],
      ["Joining text instead of adding numbers","\"17\" + \"2\" produces \"172\". int(\"17\") + int(\"2\") produces 19."],
      ["Mixing up /, //, and %","/ gives ordinary division, // gives floor division, and % gives the remainder."],
      ["Forgetting operator order","2 + 3 * 4 is 14 because multiplication happens first. Use (2 + 3) * 4 if you want 20."]
    ],
    recap:"Operators perform calculations. input() reads text, so convert numeric input before calculating. /, //, and % have different jobs: division, floor division, and remainder."
  },
  {
    steps:[
      ["1","Understand the condition","An expression such as score >= 50 is checked as either True or False. Here, 72 >= 50 is True."],
      ["2","Start a decision with if","Write if followed by the condition and a colon: if score >= 50:. The colon marks the start of the block."],
      ["3","Indent the instructions","The indented lines underneath if run only when its condition is True. Consistent indentation shows which instructions belong to the block."],
      ["4","Add another path with else","else runs when the if condition is False. It does not need another condition."],
      ["5","Check several possibilities with elif","Python checks an elif condition only if the earlier if/elif conditions were false. It runs the first matching block and then skips the remaining branches."],
      ["6","Combine conditions when needed","and requires both conditions to be true; or requires at least one. not reverses a Boolean value."]
    ],
    mistakes:[
      ["Using = instead of ==","Use = to assign a value, and == to compare two values. For example, score == 50 asks whether score equals 50."],
      ["Forgetting the colon","An if, elif, or else header must end with a colon."],
      ["Indenting the block incorrectly","The statements controlled by a condition must be indented underneath it."],
      ["Putting a broad elif before a narrow one","Python stops at the first matching branch. Check more specific ranges before broader ones."]
    ],
    recap:"Conditions let a program choose what to do. if checks the first rule, elif checks another rule when earlier ones fail, and else handles the remaining case."
  },
  {
    steps:[
      ["1","Identify the repeated instruction","Move the instruction you want repeated into the indented body of a loop."],
      ["2","Use for when you have a sequence","for number in range(1, 6): repeats once for each number produced by range()."],
      ["3","Understand range() boundaries","range(1, 6) produces 1, 2, 3, 4, 5. The start is included, but the stop value (6) is not."],
      ["4","Follow one iteration at a time","On each pass, number gets the next value. The indented print(number) runs once for that value."],
      ["5","Use while for a condition-controlled loop","while count > 0: repeats as long as the condition is True. If count starts at 3 and decreases by 1 each time, the loop stops after 3, 2, and 1."],
      ["6","Make sure the loop can finish","Change the value that controls a while condition, or provide another clear way for the condition to become False."]
    ],
    mistakes:[
      ["Expecting range() to include its stop value","range(1, 6) ends at 5. To include 6, use range(1, 7)."],
      ["Forgetting to indent the loop body","Only indented statements belong to the loop and repeat."],
      ["Never updating a while-loop condition","If count stays 3 in while count > 0, the condition remains True and the loop does not finish."],
      ["Changing a loop variable unexpectedly","Update the variable deliberately so the sequence and stopping condition are easy to follow."]
    ],
    recap:"Loops repeat instructions. Use for to process a sequence or range, and while to repeat as long as a condition is true. Remember that range() stops before its end value and that while loops need a way to finish."
  },
  {
    steps:[
      ["1","Create a list","Use square brackets and separate items with commas."],
      ["2","Use an index","Python starts list indexes at 0, so the first item is items[0]."],
      ["3","Create a dictionary","Use key:value pairs inside curly braces."],
      ["4","Read and process data","Use keys for dictionaries and indexes or loops for lists."]
    ],
    mistakes:[
      ["Using index 1 for the first list item","Python uses zero-based indexing."],
      ["Using a list index on a dictionary","Dictionaries are normally accessed by their keys."],
      ["Mixing up [] and {}","Lists use []; dictionaries use {}."]
    ],
    recap:"Lists store ordered items, while dictionaries store key-value pairs."
  },
  {
    steps:[
      ["1","Read the error","The exception type and message often tell you what went wrong."],
      ["2","Import a module","Use import followed by the module name, such as import math."],
      ["3","Call module functionality","Access functions with the module name, such as math.sqrt(49)."],
      ["4","Handle expected problems","try/except can keep a known error from stopping the whole program."]
    ],
    mistakes:[
      ["Ignoring the traceback","Read the last part of the error message for useful clues."],
      ["Forgetting to import a module","Python needs import math before using math.sqrt()."],
      ["Catching the wrong exception","Handle the specific error your code can reasonably produce."]
    ],
    recap:"Errors provide clues, modules add reusable functionality, and try/except handles expected exceptions."
  }

  ,{
    steps:[["1","Treat text as a sequence","Strings contain characters that you can index and slice."],["2","Use string methods","Methods such as upper(), lower(), and strip() transform or inspect text."],["3","Build readable messages","f-strings let you insert values directly into text."],["4","Practice slicing","A slice starts at one index and stops before the end index."]],
    mistakes:[["Forgetting zero-based indexing","The first character is at index 0."],["Expecting the end index to be included","text[0:3] stops before index 3."],["Mixing quotes and f-string syntax","An f-string needs an f before the opening quote."]],
    recap:"Strings are sequences of text, and Python provides powerful tools for indexing, slicing, formatting, and transforming them."
  },
  {
    steps:[["1","Create a tuple","Use parentheses and commas for ordered fixed data."],["2","Read tuple items","Use indexes just like with lists."],["3","Create a set","Use curly braces when you need unique values."],["4","Choose the right collection","Use tuples for fixed ordered data and sets for uniqueness."]],
    mistakes:[["Trying to change a tuple","Tuples are immutable."],["Expecting set order","Sets are not used for reliable positional order."],["Using an empty set with {}","{} creates an empty dictionary; use set() for an empty set."]],
    recap:"Tuples keep ordered immutable data, while sets keep unique values."
  },
  {
    steps:[["1","Choose the source","Start with an iterable such as range(1, 6)."],["2","Write the expression","Decide what each item should become."],["3","Add the loop","Use for to produce one result per source item."],["4","Add a condition if needed","An if at the end can filter the items."]],
    mistakes:[["Reading the order incorrectly","The expression comes before the for part."],["Forgetting brackets","A list comprehension uses square brackets."],["Making it too complicated","Use a normal loop when a comprehension becomes hard to read."]],
    recap:"List comprehensions create lists compactly by combining an expression, a loop, and optionally a condition."
  },
  {
    steps:[["1","Open the file","Use with open(filename, mode) as file."],["2","Choose a mode","r reads, w writes, and a appends."],["3","Read or write","Use read(), write(), or other file methods."],["4","Let with close it","The with block handles closing the file for you."]],
    mistakes:[["Using the wrong mode","w replaces old contents; a adds to the end."],["Forgetting the with block indentation","File operations belong inside the block."],["Using an unavailable file path","Make sure the file location is correct."]],
    recap:"with open() makes file access safer and clearer by handling the file lifecycle automatically."
  },
  {
    steps:[["1","Define a class","Use class followed by the class name and a colon."],["2","Initialize objects","__init__ runs when a new object is created."],["3","Store instance data","Use self.name or similar attributes."],["4","Add methods","Methods describe behavior that objects can perform."]],
    mistakes:[["Forgetting self","Instance methods need self as their first parameter."],["Confusing class and object","The class is the blueprint; the object is an instance."],["Calling a method without an object","Usually call object.method() so self is supplied automatically."]],
    recap:"Classes define blueprints for objects, which combine data and behavior in reusable structures."
  },
  {
    steps:[["1","Understand the request","An API exposes data or actions that another program can use."],["2","Recognize JSON","JSON commonly represents objects as key-value pairs and arrays as lists."],["3","Parse JSON","json.loads() turns JSON text into Python data."],["4","Use the data","Access dictionary keys and list items just like normal Python values."]],
    mistakes:[["Confusing JSON with a Python dictionary","JSON is text until you parse it."],["Forgetting to import json","Use import json before json.loads()."],["Using the wrong key","The key must match the JSON data exactly."]],
    recap:"APIs let programs communicate, and JSON is a common format for structured data exchanged between them."
  }

];

const badges = [
 {id:"first", medal:"🌱", name:"First Steps", desc:"Complete your first lesson.", goal:"Complete 1 lesson", test:s=>s.done.length>=1, progress:s=>[Math.min(s.done.length,1),1]},
 {id:"code", medal:"💻", name:"First Code", desc:"Run your first Python program.", goal:"Run Python 1 time", test:s=>s.runs>=1, progress:s=>[Math.min(s.runs,1),1]},
 {id:"challenge", medal:"⚔️", name:"Challenge Accepted", desc:"Solve your first coding challenge.", goal:"Solve 1 challenge", test:s=>s.challenges.length>=1, progress:s=>[Math.min(s.challenges.length,1),1]},
 {id:"five", medal:"🔥", name:"On a Roll", desc:"Complete five lessons.", goal:"Complete 5 lessons", test:s=>s.done.length>=5, progress:s=>[Math.min(s.done.length,5),5]},
 {id:"quiz", medal:"🧠", name:"Quiz Master", desc:"Answer every lesson quiz correctly.", goal:"Master all "+lessons.length+" quizzes", test:s=>s.quiz.length>=lessons.length, progress:s=>[Math.min(s.quiz.length,lessons.length),lessons.length]},
 {id:"builder", medal:"🛠️", name:"Code Builder", desc:"Solve three coding challenges.", goal:"Solve 3 challenges", test:s=>s.challenges.length>=3, progress:s=>[Math.min(s.challenges.length,3),3]},
 {id:"week", medal:"🔥", name:"Week Warrior", desc:"Build a seven-day learning streak.", goal:"Reach a 7-day streak", test:s=>s.streak>=7, progress:s=>[Math.min(s.streak,7),7]},
 {id:"python", medal:"🐍", name:"Python Fundamentals", desc:"Complete the full current learning path.", goal:"Complete all "+lessons.length+" lessons", test:s=>s.done.length>=lessons.length, progress:s=>[Math.min(s.done.length,lessons.length),lessons.length]},
 {id:"explorer", medal:"🧭", name:"Python Explorer", desc:"Reach 500 XP through real learning actions.", goal:"Earn 500 XP", test:s=>s.xp>=500, progress:s=>[Math.min(s.xp,500),500]}
];

// Keep preview/test data separate from the live site's app data.
// Supabase's own auth storage is untouched; only PyLearn-owned keys are namespaced.
const APP_STORAGE_PREFIX = location.pathname.toLowerCase().includes("/preview/")
  ? "pylearn_preview_"
  : "pylearn_prod_";
// Learning data lives only in memory while this page is open. Supabase is the
// permanent source of truth. Supabase Auth manages its own session storage.
const learningMemory = new Map();
const appStorage = {
  getItem(key) { return learningMemory.has(key) ? learningMemory.get(key) : null; },
  setItem(key, value) { learningMemory.set(key, String(value)); },
  removeItem(key) { learningMemory.delete(key); }
};
// Keep only interface preferences and unfinished coding-project drafts on-device.
const uiStorage = {
  getItem(key) { return localStorage.getItem(APP_STORAGE_PREFIX + String(key).replace(/^pylearn_/, "")); },
  setItem(key, value) { localStorage.setItem(APP_STORAGE_PREFIX + String(key).replace(/^pylearn_/, ""), value); },
  removeItem(key) { localStorage.removeItem(APP_STORAGE_PREFIX + String(key).replace(/^pylearn_/, "")); }
};

function readLocalJSON(key, fallback){
  try { return JSON.parse(appStorage.getItem(key) ?? JSON.stringify(fallback)); }
  catch { return fallback; }
}
let current = Number(appStorage.getItem("pylearn_current") || 0);
current = Number.isInteger(current) ? Math.max(0, Math.min(current, lessons.length-1)) : 0;
let state = readLocalJSON("pylearn_state", {done:[],quiz:[],challenges:[],runs:0,xp:0,streak:0,lastDay:""});
const CHALLENGE_ATTEMPTS_KEY = "pylearn_challenge_attempts";
const LESSON_REVIEWS_KEY = "pylearn_lesson_reviews";
function writeEventList(key, items) {
  appStorage.setItem(key, JSON.stringify(items));
}
function readEventList(key) {
  const value = readLocalJSON(key, []);
  return Array.isArray(value) ? value.filter(item => item && typeof item.id === "string") : [];
}
function createEventId() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  if (window.crypto?.getRandomValues) {
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;
    const hex = [...bytes].map(value => value.toString(16).padStart(2, "0"));
    return hex.slice(0,4).join("")+"-"+hex.slice(4,6).join("")+"-"+hex.slice(6,8).join("")+"-"+hex.slice(8,10).join("")+"-"+hex.slice(10).join("");
  }
  throw new Error("Secure random IDs are unavailable; this learning event was not saved.");
}

state.done=Array.isArray(state.done)?state.done.filter(Number.isInteger):[];
state.quiz=Array.isArray(state.quiz)?state.quiz.filter(Number.isInteger):[];
state.challenges=Array.isArray(state.challenges)?state.challenges.filter(Number.isInteger):[];
state.runs = Number(state.runs || 0);
state.xp = Number(state.xp || 0);
state.streak = Number(state.streak || 0);
let bookmarks = readLocalJSON("pylearn_bookmarks", []).filter(i=>Number.isInteger(i) && i>=0 && i<lessons.length);
let notes = readLocalJSON("pylearn_notes", {});
let pythonWorker = null, pythonReady = false, pythonLoading = null, quizAnswered = false, runCount = 0, activeOutput = "", runTimer = null;

const projects = [
  {id:"calculator", icon:"🧮", level:"BEGINNER", title:"Smart Calculator", req:5, skills:"variables · input · operators · conditions · functions", mission:"Build a calculator that asks for two numbers and an operation, then prints the result.", checklist:["Ask the user for two numbers","Ask for +, -, *, or /","Use a condition to choose the operation","Print a clear result"], hints:"Convert numeric input with float(). Start with if / elif for the operations.", starter:`print("Smart Calculator")

a = float(input("First number: "))
b = float(input("Second number: "))
operation = input("Operation (+, -, *, /): ")

# TODO: choose the operation and print the result
`, testText:"Build the calculator behavior yourself."},
  {id:"guess", icon:"🎲", level:"BEGINNER", title:"Number Guessing Game", req:8, skills:"loops · conditions · input · random", mission:"Make a game that chooses a secret number and keeps asking until the player guesses it.", checklist:["Generate a secret number","Ask for guesses in a loop","Tell the player higher or lower","Stop when the guess is correct"], hints:"The random module can generate the secret number. Use while for repeated guesses.", starter:`import random

secret = random.randint(1, 20)

# TODO: keep asking for guesses until the player wins
`, testText:"Make the game repeat until the correct number is guessed."},
  {id:"todo", icon:"📝", level:"CORE", title:"To-Do List", req:8, skills:"lists · loops · functions · conditions", mission:"Create a small command-line to-do list where the user can add, view, and remove tasks.", checklist:["Store tasks in a list","Show a menu repeatedly","Add a task","View tasks","Remove a task"], hints:"Put each menu action in a function when the program starts getting large.", starter:`tasks = []

# TODO: build a menu for adding, viewing, and removing tasks
`, testText:"Create a working menu-driven to-do list."},
  {id:"analyzer", icon:"📊", level:"INTERMEDIATE", title:"Text Analyzer", req:12, skills:"strings · dictionaries · loops · functions", mission:"Ask for a piece of text and report useful statistics such as word count, character count, and the most common words.", checklist:["Read text from the user","Count characters and words","Normalize words","Count word frequencies","Display useful results"], hints:"split() helps with words. A dictionary is useful for counting frequencies.", starter:`text = input("Enter some text: ")

# TODO: analyze the text and print useful statistics
`, testText:"Turn raw text into a useful report."},
  {id:"weather", icon:"🌦️", level:"INTERMEDIATE", title:"Weather Dashboard", req:14, skills:"APIs · JSON · requests · error handling", mission:"Fetch weather data from a public API, parse the JSON response, and display a small weather report.", checklist:["Send an HTTP request","Check for errors","Parse JSON data","Extract useful fields","Display a readable report"], hints:"Use requests.get() and response.json(). Always handle a failed request gracefully.", starter:`import requests

# TODO: choose an API endpoint and fetch weather data
# response = requests.get(...)
`, testText:"Connect Python to real-world data and handle failure safely."}
];

let projectState = JSON.parse(uiStorage.getItem("pylearn_projects") || '{}');
let activeProject = null;


const $ = id => document.getElementById(id);

// Supabase connection: only the project URL and publishable key belong in browser code.
const SUPABASE_URL = "https://vzgbxoxscmlmacxciwze.supabase.co";
const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_KQo7xmr50dXipb4dm_i2NA_tNGGg-Lg";
const supabaseClient = window.supabase?.createClient
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY)
  : null;

function setAuthMessage(message, type="info") {
  const el = $("authMessage");
  if (!el) return;
  el.textContent = message;
  el.dataset.type = type;
}
function showAuthForm(mode) {
  $("signInForm").hidden = mode !== "signin";
  $("signUpForm").hidden = mode !== "signup";
  $("authHeading").textContent = mode === "signup" ? "Start your PyLearn account." : "Save your learning journey.";
  $("authDescription").textContent = mode === "signup"
    ? "Create an account with your email and a password."
    : "Sign in to save your progress, notes, bookmarks, and revision history to the cloud.";
  setAuthMessage("");
}
async function startSocialSignIn(provider, button) {
  if (!supabaseClient) {
    setAuthMessage("The sign-in service could not load. Check your internet connection and refresh the page.", "error");
    return;
  }
  const originalText = button.textContent;
  document.querySelectorAll(".auth-provider").forEach(item => { item.disabled = true; });
  button.textContent = "Connecting…";
  setAuthMessage("");
  const options = { redirectTo: window.location.origin + window.location.pathname };
  if (provider === "azure") options.scopes = "email";
  try {
    const { error } = await supabaseClient.auth.signInWithOAuth({ provider, options });
    if (error) throw error;
  } catch (error) {
    setAuthMessage(error.message || "Could not start sign-in. Please try again.", "error");
    document.querySelectorAll(".auth-provider").forEach(item => { item.disabled = false; });
    button.textContent = originalText;
  }
}
function renderAuthSession(user) {
  $("authForms").hidden = !!user;
  $("authSignedIn").hidden = !user;
  if (user) {
    $("signedInEmail").textContent = user.email || "Signed-in account";
    $("authHeading").textContent = "Welcome to PyLearn.";
    $("authDescription").textContent = "Your progress, notes, bookmarks, and study history are saved to your account.";
    setAuthMessage("You're signed in successfully.", "success");
  } else {
    showAuthForm("signin");
    xpInitializedUserId = null;
    state = {done:[],quiz:[],challenges:[],runs:0,xp:0,streak:0,lastDay:""};
    bookmarks = [];
    notes = {};
    current = 0;
    renderLessons();
    renderLesson();
    renderStudyTools();
    renderLessonReview();
  }
}
async function initializeAuth() {
  if (!supabaseClient) {
    setAuthMessage("The sign-in service could not load. Check your internet connection and refresh the page.", "error");
    return;
  }
  $("showSignUp").addEventListener("click", () => showAuthForm("signup"));
  $("showSignIn").addEventListener("click", () => showAuthForm("signin"));
  $("googleSignIn").addEventListener("click", event => startSocialSignIn("google", event.currentTarget));
  $("microsoftSignIn").addEventListener("click", event => startSocialSignIn("azure", event.currentTarget));
  $("githubSignIn").addEventListener("click", event => startSocialSignIn("github", event.currentTarget));
  $("gitlabSignIn").addEventListener("click", event => startSocialSignIn("gitlab", event.currentTarget));
  $("signInForm").addEventListener("submit", async event => {
    event.preventDefault();
    const button = $("signInButton");
    button.disabled = true;
    button.textContent = "Signing in…";
    setAuthMessage("");
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: $("signInEmail").value.trim(),
      password: $("signInPassword").value
    });
    button.disabled = false;
    button.textContent = "Sign in";
    if (error) setAuthMessage(error.message, "error");
    else renderAuthSession(data.user);
  });
  $("signUpForm").addEventListener("submit", async event => {
    event.preventDefault();
    const button = $("signUpButton");
    button.disabled = true;
    button.textContent = "Creating account…";
    setAuthMessage("");
    const { data, error } = await supabaseClient.auth.signUp({
      email: $("signUpEmail").value.trim(),
      password: $("signUpPassword").value,
      options: { emailRedirectTo: "https://yabu528.github.io/Pylearn/" }
    });
    button.disabled = false;
    button.textContent = "Create account";
    if (error) {
      setAuthMessage(error.message, "error");
    } else if (data.session) {
      renderAuthSession(data.user);
    } else {
      showAuthForm("signin");
      setAuthMessage("Account created. Check your email for a confirmation link, then return here and sign in.", "success");
    }
  });
  $("signOutButton").addEventListener("click", async () => {
    const { error } = await supabaseClient.auth.signOut();
    if (error) setAuthMessage(error.message, "error");
  });
  const { data: { session }, error } = await supabaseClient.auth.getSession();
  if (error) setAuthMessage(error.message, "error");
  activateCloudUser(session?.user || null);
  currentCloudUser = session?.user || null;
  loadCosmeticPreference(currentCloudUser);
  renderAuthSession(currentCloudUser);
  if (currentCloudUser) setTimeout(() => syncLearningData(), 0);
  supabaseClient.auth.onAuthStateChange((_event, sessionNow) => {
    activateCloudUser(sessionNow?.user || null);
    currentCloudUser = sessionNow?.user || null;
    loadCosmeticPreference(currentCloudUser);
    renderAuthSession(currentCloudUser);
    if (currentCloudUser) setTimeout(() => syncLearningData(), 0);
  });
}


let currentCloudUser = null;
let cloudAchievements = [];
let achievementsInitializedUserId = null;
let xpInitializedUserId = null;
let cloudSyncRunning = false;
let cloudSyncQueued = false;
let cloudSyncTimer = null;
let cloudRetryAttempt = 0;
let noteSaveTimer = null;
let noteSaveLessonId = null;
let noteSaveState = "idle";
const NOTE_META_KEY = "pylearn_note_sync_meta";
const BOOKMARK_DELETIONS_KEY = "pylearn_bookmark_deletions";
const CLOUD_USER_KEY = "pylearn_cloud_user_id";
const readMap = key => readLocalJSON(key, {});

const cosmeticPalettes = [
  {id:"classic",name:"Classic Blue",icon:"🌊",unlock:1,primary:"#2563eb",accent:"#60a5fa",description:"The original PyLearn look."},
  {id:"violet",name:"Violet Dream",icon:"🔮",unlock:2,primary:"#7c3aed",accent:"#a78bfa",description:"A vivid purple learning space."},
  {id:"emerald",name:"Emerald Grove",icon:"🌿",unlock:4,primary:"#059669",accent:"#34d399",description:"A calm green workspace."},
  {id:"sunset",name:"Sunset Glow",icon:"🌅",unlock:7,primary:"#ea580c",accent:"#fb923c",description:"Warm orange and golden-hour energy."}
];
let selectedCosmetic = "classic";
function cosmeticFor(id){return cosmeticPalettes.find(item=>item.id===id)||cosmeticPalettes[0]}
function applyCosmetic(id){
  const palette=cosmeticFor(id);
  selectedCosmetic=palette.id;
  const root=document.documentElement;
  root.style.setProperty("--purple",palette.primary);
  root.style.setProperty("--purple2",palette.accent);
  renderCosmetics();
}
function loadCosmeticPreference(user=currentCloudUser){
  const saved=user ? (user.user_metadata?.pylearn_cosmetic || "classic") : (uiStorage.getItem("pylearn_cosmetic") || "classic");
  applyCosmetic(saved);
}
async function chooseCosmetic(id){
  const palette=cosmeticFor(id), level=getLevelInfo().level;
  if(level<palette.unlock){toast("Reach Level "+palette.unlock+" to unlock this theme.");return}
  if(currentCloudUser){
    const button=document.querySelector('[data-cosmetic="'+id+'"]');
    if(button) button.disabled=true;
    const {data,error}=await supabaseClient.auth.updateUser({data:{pylearn_cosmetic:id}});
    if(button) button.disabled=false;
    if(error){toast("Couldn't save your theme. Please try again.","error");return}
    currentCloudUser=data.user||currentCloudUser;
  }else{
    uiStorage.setItem("pylearn_cosmetic",id);
  }
  applyCosmetic(id);
  toast(palette.name+" applied.","success");
}
function renderCosmetics(){
  const host=$("cosmeticOptions");
  if(!host)return;
  const level=getLevelInfo().level;
  const levelLabel=$("cosmeticLevel");
  if(levelLabel) levelLabel.textContent="LEVEL "+level;
  host.innerHTML=cosmeticPalettes.map(palette=>{
    const unlocked=level>=palette.unlock, active=selectedCosmetic===palette.id;
    return `<button type="button" class="cosmetic-option ${active?"selected":""} ${unlocked?"":"locked"}" data-cosmetic="${palette.id}" ${unlocked?`onclick="chooseCosmetic('${palette.id}')"`:"disabled"} aria-pressed="${active}" aria-label="${palette.name}, ${unlocked?"unlocked":"unlocks at level "+palette.unlock}">
      <span class="cosmetic-swatch" style="--swatch-primary:${palette.primary};--swatch-accent:${palette.accent}"><i></i><i></i><i></i></span>
      <span class="cosmetic-details"><b>${palette.icon} ${palette.name}</b><small>${unlocked?palette.description:"Unlocks at Level "+palette.unlock}</small></span>
      <span class="cosmetic-state">${active?"✓ ACTIVE":unlocked?"SELECT":"🔒"}</span>
    </button>`;
  }).join("");
  const note=$("cosmeticSaveNote");
  if(note) note.textContent=currentCloudUser?"Your selected theme is saved to your account and follows you across devices.":"Guest theme choices are saved on this device. Sign in to sync them across devices.";
}

function activateCloudUser(user) {
  if (!user?.id) return;
  const previousUserId = appStorage.getItem(CLOUD_USER_KEY);
  if (previousUserId && previousUserId !== user.id) {
    xpInitializedUserId = null;
    achievementsInitializedUserId = null;
    // Never carry one account's browser cache into another account.
    state = {done:[],quiz:[],challenges:[],runs:0,xp:0,streak:0,lastDay:""};
    bookmarks = [];
    notes = {};
    current = 0;
    appStorage.setItem("pylearn_state", JSON.stringify(state));
    appStorage.setItem("pylearn_current", "0");
    appStorage.setItem("pylearn_bookmarks", "[]");
    appStorage.setItem("pylearn_notes", "{}");
    appStorage.setItem(CHALLENGE_ATTEMPTS_KEY, "[]");
    appStorage.setItem(LESSON_REVIEWS_KEY, "[]");
    appStorage.removeItem(NOTE_META_KEY);
    appStorage.removeItem(BOOKMARK_DELETIONS_KEY);
    appStorage.removeItem("pylearn_reward_requests");
    cloudAchievements = [];
  }
  appStorage.setItem(CLOUD_USER_KEY, user.id);
}
function queueCloudSync() {
  if (!currentCloudUser || !supabaseClient) return;
  if (!navigator.onLine) {
    if (noteSaveState === "pending" || noteSaveState === "saving") {
      noteSaveState = "offline";
      updateNoteStatus();
    }
    return;
  }
  clearTimeout(cloudSyncTimer);
  cloudSyncTimer = setTimeout(() => syncLearningData(), 350);
}
window.addEventListener("online", () => {
  if (currentCloudUser) {
    if (noteSaveState === "offline") noteSaveState = "saving";
    updateNoteStatus();
    syncLearningData();
  }
});
window.addEventListener("pagehide", () => {
  if (noteSaveTimer) {
    clearTimeout(noteSaveTimer);
    noteSaveTimer = null;
    saveNotes();
  }
});
async function syncLearningData() {
  if (!currentCloudUser || !supabaseClient) return;
  if (cloudSyncRunning) { cloudSyncQueued = true; return; }
  cloudSyncRunning = true;
  if (noteSaveState === "pending" || noteSaveState === "offline" || noteSaveState === "error") {
    noteSaveState = "saving";
    updateNoteStatus();
  }
  const userId = currentCloudUser.id;
  const hadAuthoritativeXp = xpInitializedUserId === userId;
  const xpBeforeSync = Number(state.xp || 0);
  try {
    const [progressRes, notesRes, bookmarksRes, reviewsRes, attemptsRes] = await Promise.all([
      supabaseClient.from("lesson_progress").select("lesson_id,completed,quiz_best_score,challenge_completed").eq("user_id", userId),
      supabaseClient.from("user_notes").select("lesson_id,content,updated_at,deleted_at").eq("user_id", userId),
      supabaseClient.from("user_bookmarks").select("lesson_id,deleted_at").eq("user_id", userId),
      supabaseClient.from("lesson_reviews").select("*").eq("user_id", userId).order("reviewed_at", {ascending:false}).limit(500),
      supabaseClient.from("challenge_attempts").select("*").eq("user_id", userId).order("attempted_at", {ascending:false}).limit(1000)
    ]);
    for (const r of [progressRes, notesRes, bookmarksRes, reviewsRes, attemptsRes]) if (r.error) throw r.error;
    if (!currentCloudUser || currentCloudUser.id !== userId) return;

    let localReviews = readEventList(LESSON_REVIEWS_KEY);
    let localAttempts = readEventList(CHALLENGE_ATTEMPTS_KEY);
    // Append-only event rows use INSERT, never UPSERT (authenticated users
    // deliberately have no UPDATE permission on these tables). Only sync
    // events created for this exact account; guest/other-account events stay local.
    const syncAppendOnlyEvents = async (table, events) => {
      const ownedPending = events.filter(item => !item.synced && item.user_id === userId);
      const syncedIds = new Set();
      for (const item of ownedPending) {
        const { synced, ...row } = item;
        const { error } = await supabaseClient.from(table).insert(row);
        if (error && error.code !== "23505") throw error;
        // A duplicate UUID means a previous retry already inserted this event.
        syncedIds.add(item.id);
      }
      return events.map(item => syncedIds.has(item.id) ? {...item, synced:true} : item);
    };
    localReviews = await syncAppendOnlyEvents("lesson_reviews", localReviews);
    localAttempts = await syncAppendOnlyEvents("challenge_attempts", localAttempts);
    appStorage.setItem(LESSON_REVIEWS_KEY, JSON.stringify(localReviews));
    appStorage.setItem(CHALLENGE_ATTEMPTS_KEY, JSON.stringify(localAttempts));
    const reviewIds = new Set(localReviews.map(item => item.id));
    for (const item of (reviewsRes.data || [])) if (!reviewIds.has(item.id)) localReviews.push({...item, synced:true});
    const attemptIds = new Set(localAttempts.map(item => item.id));
    for (const item of (attemptsRes.data || [])) if (!attemptIds.has(item.id)) localAttempts.push({...item, synced:true});
    localReviews = localReviews.slice(-500);
    localAttempts = localAttempts.slice(-1000);
    appStorage.setItem(LESSON_REVIEWS_KEY, JSON.stringify(localReviews));
    appStorage.setItem(CHALLENGE_ATTEMPTS_KEY, JSON.stringify(localAttempts));

    const remoteProgress = progressRes.data || [];
    const progressById = new Map(remoteProgress.map(row => [Number(row.lesson_id), row]));
    const mergedDone = new Set(state.done);
    const mergedQuiz = new Set(state.quiz);
    const mergedChallenges = new Set(state.challenges);
    remoteProgress.forEach(row => {
      const id = Number(row.lesson_id);
      if (!Number.isInteger(id) || id < 0 || id >= lessons.length) return;
      if (row.completed) mergedDone.add(id);
      if (Number(row.quiz_best_score || 0) >= 100) mergedQuiz.add(id);
      if (row.challenge_completed) mergedChallenges.add(id);
    });
    state.done = [...mergedDone].sort((a,b)=>a-b);
    state.quiz = [...mergedQuiz].sort((a,b)=>a-b);
    state.challenges = [...mergedChallenges].sort((a,b)=>a-b);

    const progressUpserts = lessons.map((_, i) => ({
      user_id: userId,
      lesson_id: String(i),
      completed: state.done.includes(i) || !!progressById.get(i)?.completed,
      quiz_best_score: state.quiz.includes(i) || Number(progressById.get(i)?.quiz_best_score || 0) >= 100 ? 100 : (progressById.get(i)?.quiz_best_score ?? null),
      challenge_completed: state.challenges.includes(i) || !!progressById.get(i)?.challenge_completed
    }));
    const progressWrite = await supabaseClient.from("lesson_progress").upsert(progressUpserts, {onConflict:"user_id,lesson_id"});
    if (progressWrite.error) throw progressWrite.error;
    if (!currentCloudUser || currentCloudUser.id !== userId) return;

    // Award fixed learning rewards on the server after the corresponding
    // progress record has reached Supabase. The server deduplicates each event.
    const rewardMarkers = readMap("pylearn_reward_requests");
    const rewardEvents = [
      ...state.quiz.map(id => ({lesson_id:id,event_type:"quiz"})),
      ...state.done.map(id => ({lesson_id:id,event_type:"lesson"})),
      ...state.challenges.map(id => ({lesson_id:id,event_type:"challenge"}))
    ];
    for (const event of rewardEvents) {
      const eventKey = String(event.lesson_id) + ":" + event.event_type;
      if (rewardMarkers[eventKey]) continue;
      const { error: rewardError } = await supabaseClient.functions.invoke("award-learning-reward", {
        body: { lesson_id: String(event.lesson_id), event_type: event.event_type }
      });
      if (rewardError) {
        // A reward service hiccup must not block notes/bookmarks from syncing.
        console.warn("PyLearn reward sync will retry later:", rewardError);
        continue;
      }
      rewardMarkers[eventKey] = true;
      appStorage.setItem("pylearn_reward_requests", JSON.stringify(rewardMarkers));
      if (!currentCloudUser || currentCloudUser.id !== userId) return;
    }

    // A successful Python run unlocks First Code for signed-in users.
    // This request is idempotent and does not award XP; failed requests retry
    // naturally on the next learning-data sync.
    if (state.runs >= 1) {
      const { error: codeAchievementError } = await supabaseClient.functions.invoke("award-python-run", { body: {} });
      if (codeAchievementError) console.warn("PyLearn First Code achievement will retry later:", codeAchievementError);
      if (!currentCloudUser || currentCloudUser.id !== userId) return;
    }

    const [statsRes, achievementsRes] = await Promise.all([
      supabaseClient.from("user_stats").select("xp,streak,last_active_date").eq("user_id", userId).single(),
      supabaseClient.from("user_achievements").select("achievement_id").eq("user_id", userId)
    ]);
    if (statsRes.error) throw statsRes.error;
    if (achievementsRes.error) throw achievementsRes.error;
    if (!currentCloudUser || currentCloudUser.id !== userId) return;
    // XP is account-wide and authoritative on the server.
    // Never add browser-local legacy XP: it would make totals differ by device.
    const authoritativeXp = Number(statsRes.data.xp || 0);
    const previousLevel = getLevelInfo(xpBeforeSync).level;
    const nextLevel = getLevelInfo(authoritativeXp).level;
    state.xp = authoritativeXp;
    state.streak = Number(statsRes.data.streak || 0);
    state.lastDay = statsRes.data.last_active_date || "";
    const previousAchievements = new Set(cloudAchievements);
    const isFirstAchievementSync = achievementsInitializedUserId !== userId;
    cloudAchievements = (achievementsRes.data || []).map(row => row.achievement_id);
    achievementsInitializedUserId = userId;
    renderBadges();
    // Announce only achievements earned since this account's first sync in this session.
    // This avoids replaying old unlocks on refresh or when signing in on another device.
    if (!isFirstAchievementSync) {
      badges.filter(b => cloudAchievements.includes(b.id) && !previousAchievements.has(b.id))
        .forEach(b => toast(`Badge unlocked: ${b.name}`, "success"));
    }
    xpInitializedUserId = userId;
    if (hadAuthoritativeXp && nextLevel > previousLevel) {
      const levelUp = {
        title: nextLevel === previousLevel + 1 ? `Level ${nextLevel} reached!` : `${nextLevel - previousLevel} levels gained!`,
        message: `You advanced from Level ${previousLevel} to Level ${nextLevel}. You are now a ${getLevelInfo(authoritativeXp).title}. Keep learning at your own pace.`,
        eyebrow: "LEVEL UP"
      };
      const modal = $("celebrationModal");
      if (modal && !modal.hidden) window.__pendingLevelUp = levelUp;
      else celebrate(levelUp.title, levelUp.message, 0, levelUp.eyebrow);
    }
    appStorage.setItem("pylearn_state", JSON.stringify(state));

    const noteMeta = readMap(NOTE_META_KEY);
    const remoteNotes = new Map((notesRes.data || []).map(row => [String(row.lesson_id), row]));
    const noteWrites = [];
    for (let i=0;i<lessons.length;i++) {
      const id=String(i), localValue=notes[id] || "", remote=remoteNotes.get(id);
      const meta=noteMeta[id] || {};
      // Existing notes from before cloud sync have no timestamp metadata.
      // Treat them as local-first during their initial migration so they
      // are not overwritten by an older cloud copy.
      if (localValue && !Number(meta.updatedAt)) {
        meta.updatedAt=Date.now();
        meta.deleted=false;
        noteMeta[id]=meta;
      }
      const localChangedAt=Number(meta.updatedAt || 0);
      const remoteChangedAt=remote ? new Date(remote.updated_at).getTime() : 0;
      if (remote && remoteChangedAt > localChangedAt) {
        if (remote.deleted_at) delete notes[id]; else notes[id]=remote.content || "";
        noteMeta[id]={updatedAt:remoteChangedAt,deleted:!!remote.deleted_at};
      } else if (localValue || meta.deleted) {
        noteWrites.push({
          user_id:userId, lesson_id:id, content:localValue,
          deleted_at:meta.deleted ? new Date(localChangedAt || Date.now()).toISOString() : null,
          updated_at:new Date(localChangedAt || Date.now()).toISOString()
        });
      }
    }
    if (noteWrites.length) {
      const noteWrite=await supabaseClient.from("user_notes").upsert(noteWrites,{onConflict:"user_id,lesson_id"});
      if(noteWrite.error) throw noteWrite.error;
      if (!currentCloudUser || currentCloudUser.id !== userId) return;
    }
    // A note can be edited while the cloud upsert is awaiting the network.
    // Merge newer local metadata back in instead of overwriting it with this
    // sync's older snapshot; the queued follow-up sync will upload that edit.
    const latestNoteMeta = readMap(NOTE_META_KEY);
    for (const [id, latestMeta] of Object.entries(latestNoteMeta)) {
      if (Number(latestMeta?.updatedAt || 0) > Number(noteMeta[id]?.updatedAt || 0)) {
        noteMeta[id] = latestMeta;
      }
    }
    appStorage.setItem("pylearn_notes",JSON.stringify(notes));
    appStorage.setItem(NOTE_META_KEY,JSON.stringify(noteMeta));

    const deletedBookmarks=readMap(BOOKMARK_DELETIONS_KEY);
    const remoteBookmarks=new Map((bookmarksRes.data||[]).map(row=>[Number(row.lesson_id),row]));
    const activeRemote=new Set((bookmarksRes.data||[]).filter(row=>!row.deleted_at).map(row=>Number(row.lesson_id)));
    const remoteDeleted=new Set((bookmarksRes.data||[]).filter(row=>row.deleted_at).map(row=>Number(row.lesson_id)));
    const localBookmarks=new Set(bookmarks);
    for(const i of activeRemote) if(!deletedBookmarks[String(i)]) localBookmarks.add(i);
    for(const i of remoteDeleted) { if(Number(deletedBookmarks[String(i)]) < 0) localBookmarks.add(i); else localBookmarks.delete(i); }
    for(const key of Object.keys(deletedBookmarks)) if(Number(deletedBookmarks[key]) > 0) localBookmarks.delete(Number(key));
    bookmarks=[...localBookmarks].filter(i=>Number.isInteger(i)&&i>=0&&i<lessons.length).sort((a,b)=>a-b);
    const bookmarkWrites=[];
    for(let i=0;i<lessons.length;i++){
      const id=String(i), remote=remoteBookmarks.get(i), deleted=Number(deletedBookmarks[id]) > 0;
      if(deleted || bookmarks.includes(i) || remote){
        const deletedAt = deleted
          ? new Date(deletedBookmarks[id]).toISOString()
          : (bookmarks.includes(i) ? null : (remote?.deleted_at || null));
        bookmarkWrites.push({user_id:userId,lesson_id:id,deleted_at:deletedAt});
      }
    }
    if(bookmarkWrites.length){
      const bookmarkWrite=await supabaseClient.from("user_bookmarks").upsert(bookmarkWrites,{onConflict:"user_id,lesson_id"});
      if(bookmarkWrite.error) throw bookmarkWrite.error;
      if (!currentCloudUser || currentCloudUser.id !== userId) return;
    }
    // Clear only the bookmark markers that this sync actually processed.
    // A user may add/remove a bookmark while the cloud request is in flight;
    // preserve any newer marker so the queued follow-up sync can upload it.
    const latestBookmarkMarkers = readMap(BOOKMARK_DELETIONS_KEY);
    for (const [key, processedValue] of Object.entries(deletedBookmarks)) {
      if (latestBookmarkMarkers[key] === processedValue) {
        delete latestBookmarkMarkers[key];
      }
    }
    appStorage.setItem(BOOKMARK_DELETIONS_KEY, JSON.stringify(latestBookmarkMarkers));
    appStorage.setItem("pylearn_state", JSON.stringify(state));
    appStorage.setItem("pylearn_current", String(current));
    appStorage.setItem("pylearn_bookmarks", JSON.stringify(bookmarks));
    renderLesson(); renderLessons(); renderStudyTools(); renderLessonReview();
    cloudRetryAttempt = 0;
    if (noteSaveState === "saving") noteSaveState = "synced";
    setAuthMessage("Your progress, notes, bookmarks, and study history are synced.", "success");
    updateNoteStatus();
    renderStudyTools();
  } catch (error) {
    console.error("PyLearn cloud sync failed:", error);
    if (noteSaveState === "saving") noteSaveState = navigator.onLine ? "error" : "offline";
    updateNoteStatus();
    setAuthMessage("Cloud save failed: " + (error.message || "Please check your connection.") + " Your notes remain saved on this device and PyLearn will retry when possible.", "error");
    if (navigator.onLine && cloudRetryAttempt < 5) {
      const delay = Math.min(30000, 2000 * (2 ** cloudRetryAttempt));
      cloudRetryAttempt += 1;
      clearTimeout(cloudSyncTimer);
      cloudSyncTimer = setTimeout(() => queueCloudSync(), delay);
    }
  } finally {
    cloudSyncRunning=false;
    if(cloudSyncQueued){cloudSyncQueued=false;queueCloudSync();}
  }
}
function save(){
  if (!currentCloudUser) return;
  appStorage.setItem("pylearn_state",JSON.stringify(state));
  appStorage.setItem("pylearn_current",String(current));
  queueCloudSync();
}
function go(id){$(id)?.scrollIntoView({behavior:"smooth",block:"start"}); if(id==="playground" && !pythonReady && !pythonLoading) initPython();}
function saveBookmarks(){if(!currentCloudUser)return;appStorage.setItem("pylearn_bookmarks",JSON.stringify(bookmarks));queueCloudSync()}
function saveNotes(){if(!currentCloudUser)return;appStorage.setItem("pylearn_notes",JSON.stringify(notes));queueCloudSync()}
function toggleBookmark(){
  if(!currentCloudUser){toast("Sign in to save bookmarks.");return}
  const i=bookmarks.indexOf(current);
  const deletions=readMap(BOOKMARK_DELETIONS_KEY);
  if(i===-1){bookmarks.push(current);deletions[String(current)]=-Date.now();toast("Lesson bookmarked","success");}
  else{bookmarks.splice(i,1);deletions[String(current)]=Date.now();toast("Bookmark removed");}
  appStorage.setItem(BOOKMARK_DELETIONS_KEY,JSON.stringify(deletions));
  saveBookmarks(); renderStudyTools(); renderLessonBookmark();
}
function renderLessonBookmark(){
  const b=$("bookmarkLesson"); if(!b) return;
  b.disabled=!currentCloudUser;
  b.title=currentCloudUser?"Save this lesson to your account":"Sign in to save bookmarks";
  const saved=bookmarks.includes(current);
  b.textContent=saved?"★ Bookmarked":"☆ Bookmark lesson";
  b.classList.toggle("saved",saved);
}
function updateNoteStatus(){
  const status=$("noteStatus"), hint=$("noteSyncHint");
  if(!status) return;
  const hasNote=!!(notes[String(current)]||"").trim();
  const labels={
    idle:hasNote?(currentCloudUser?"Saved to your account":"Sign in to sync notes"):"No note yet",
    pending:"Saved locally · waiting to sync",
    saving:"Syncing to your account…",
    synced:hasNote?"All changes synced":(readMap(NOTE_META_KEY)[String(current)]?.deleted?"Note deletion synced":"No note yet"),
    offline:"Saved on this device · offline",
    error:"Sync failed · will retry"
  };
  status.textContent=!currentCloudUser?"Sign in to sync notes":(labels[noteSaveState]||labels.idle);
  status.dataset.state=currentCloudUser?noteSaveState:"signed-out";
  if(hint) hint.textContent=noteSaveState==="offline"?"Your changes are safe on this device until you're online.":noteSaveState==="error"?"Your changes remain on this device. PyLearn will retry syncing.":"Notes are saved automatically to your PyLearn account.";
}
function noteEditorText(box){
  return String(box?.innerText||box?.textContent||"").replace(/\u00a0/g," ").trim();
}
function sanitizeNoteHTML(value){
  const raw=String(value||"");
  if(!raw.trim()) return "";
  if(!/<\/?(p|br|strong|b|em|i|u|s|strike|ul|ol|li|h[1-6]|blockquote|pre|code|a|hr|table|thead|tbody|tr|td|th|input|span|font|div)\b/i.test(raw)){
    const escaped=raw.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");
    return "<p>"+escaped.replace(/\r?\n/g,"<br>")+"</p>";
  }
  const parsed=new DOMParser().parseFromString("<body>"+raw+"</body>","text/html");
  const allowed=new Set(["P","DIV","BR","STRONG","B","EM","I","U","S","STRIKE","UL","OL","LI","H1","H2","H3","H4","H5","H6","BLOCKQUOTE","PRE","CODE","A","HR","TABLE","THEAD","TBODY","TR","TD","TH","INPUT","SPAN","FONT"]);
  const clean=node=>{
    [...node.childNodes].forEach(child=>{
      if(child.nodeType!==1) return;
      if(!allowed.has(child.tagName)){
        child.replaceWith(...child.childNodes);
        return;
      }
      [...child.attributes].forEach(attr=>{
        const name=attr.name.toLowerCase(), value=attr.value;
        if(child.tagName==="SPAN"&&name==="style"){
          const safe=value.split(";").map(part=>part.trim()).filter(part=>/^(color|background-color):\s*(#[0-9a-f]{3,8}|[a-z]{3,20}|rgba?\([\d\s.,%]+\))$/i.test(part)).join(";");
          if(safe) child.setAttribute("style",safe); else child.removeAttribute(attr.name);
          return;
        }
        const keep=(child.tagName==="A"&&name==="href"&&/^(https?:|mailto:)/i.test(value))
          ||(["TD","TH"].includes(child.tagName)&&["colspan","rowspan"].includes(name)&&/^\d{1,2}$/.test(value))
          ||(child.tagName==="INPUT"&&name==="type"&&value==="checkbox")
          ||(child.tagName==="INPUT"&&name==="checked")
          ||(child.tagName==="FONT"&&name==="color"&&/^(#[0-9a-f]{3,8}|[a-z]{3,20})$/i.test(value));
        if(!keep) child.removeAttribute(attr.name);
      });
      if(child.tagName==="INPUT"&&child.getAttribute("type")!=="checkbox") child.remove();
      else clean(child);
    });
  };
  clean(parsed.body);
  return parsed.body.innerHTML;
}
function notePlainText(value){
  const temp=document.createElement("div");
  temp.innerHTML=sanitizeNoteHTML(value);
  return String(temp.innerText||temp.textContent||"").replace(/\s+/g," ").trim();
}
function updateNoteCharacterCount(){
  const box=$("lessonNotes"), count=$("noteCharCount");
  if(!box||!count) return;
  const n=noteEditorText(box).length;
  count.textContent=n.toLocaleString()+" character"+(n===1?"":"s");
}
function handleNoteInput(){
  if(!currentCloudUser) return;
  const box=$("lessonNotes");
  if(!box) return;
  const lessonId=String(current), value=sanitizeNoteHTML(box.innerHTML), hasText=!!notePlainText(value);
  const meta=readMap(NOTE_META_KEY), updatedAt=Date.now();
  if(hasText) notes[lessonId]=value;
  else delete notes[lessonId];
  meta[lessonId]={updatedAt,deleted:!hasText};
  appStorage.setItem("pylearn_notes",JSON.stringify(notes));
  appStorage.setItem(NOTE_META_KEY,JSON.stringify(meta));
  noteSaveState=navigator.onLine?"pending":"offline";
  updateNoteStatus();
  updateNoteCharacterCount();
  clearTimeout(noteSaveTimer);
  noteSaveLessonId=lessonId;
  noteSaveTimer=setTimeout(()=>{
    noteSaveTimer=null;
    noteSaveLessonId=null;
    saveNotes();
    if(currentCloudUser && navigator.onLine) {
      noteSaveState="saving";
      updateNoteStatus();
    }
  },700);
  renderSavedNotesList();
}
function saveCurrentNote(show=true){
  if(!currentCloudUser){toast("Sign in to save lesson notes.");return}
  const box=$("lessonNotes"); if(!box) return;
  clearTimeout(noteSaveTimer);
  noteSaveTimer=null;
  noteSaveLessonId=null;
  const value=sanitizeNoteHTML(box.innerHTML), hasText=!!notePlainText(value), lessonId=String(current), meta=readMap(NOTE_META_KEY);
  if(hasText) notes[lessonId]=value; else delete notes[lessonId];
  meta[lessonId]={updatedAt:Date.now(),deleted:!hasText};
  appStorage.setItem(NOTE_META_KEY,JSON.stringify(meta));
  appStorage.setItem("pylearn_notes",JSON.stringify(notes));
  noteSaveState=navigator.onLine?"saving":"offline";
  updateNoteStatus();
  updateNoteCharacterCount();
  renderSavedNotesList();
  queueCloudSync();
  if(show) toast("Note saved. Syncing to your account.","success");
}
function clearCurrentNote(){
  if(!currentCloudUser){toast("Sign in to manage saved notes.");return}
  const dialog=$("noteClearDialog");
  if(!dialog){toast("The confirmation window is unavailable. Your note was not cleared.","error");return}
  dialog.hidden=false;
  $("noteClearTitle").textContent="Clear this lesson note?";
  $("noteClearMessage").textContent="This removes the note for "+(lessons[current]?.short||"this lesson")+" from your notebook and syncs the change to your account.";
  $("noteClearDialog").querySelector("button.ghost")?.focus();
}
function closeNoteClearConfirm(){
  const dialog=$("noteClearDialog");
  if(dialog) dialog.hidden=true;
}
function confirmClearCurrentNote(){
  if(!currentCloudUser){closeNoteClearConfirm();toast("Sign in to manage saved notes.");return}
  closeNoteClearConfirm();
  clearTimeout(noteSaveTimer);
  noteSaveTimer=null;
  noteSaveLessonId=null;
  const box=$("lessonNotes");
  if(box) box.innerHTML="";
  delete notes[String(current)];
  const meta=readMap(NOTE_META_KEY);
  meta[String(current)]={updatedAt:Date.now(),deleted:true};
  appStorage.setItem(NOTE_META_KEY,JSON.stringify(meta));
  appStorage.setItem("pylearn_notes",JSON.stringify(notes));
  noteSaveState=navigator.onLine?"saving":"offline";
  updateNoteStatus();
  updateNoteCharacterCount();
  renderSavedNotesList();
  queueCloudSync();
  toast("Note cleared. Syncing the change.","success");
}
function closeNoteMenus(){
  document.querySelectorAll(".note-custom-menu").forEach(menu=>menu.hidden=true);
  document.querySelectorAll(".menu-trigger[aria-controls]").forEach(button=>button.setAttribute("aria-expanded","false"));
}
function toggleNoteMenu(name){
  const menu=$("noteMenu"+name.charAt(0).toUpperCase()+name.slice(1));if(!menu)return;
  const wasOpen=!menu.hidden;closeNoteMenus();
  if(!wasOpen){menu.hidden=false;document.querySelector('[aria-controls="'+menu.id+'"]')?.setAttribute("aria-expanded","true")}
}
function openNoteLinkDialog(){
  closeNoteMenus();
  const box=$("lessonNotes"),dialog=$("noteLinkDialog");if(!box||!dialog)return;
  const sel=window.getSelection();if(sel?.rangeCount&&box.contains(sel.anchorNode))window.__pylearnNoteRange=sel.getRangeAt(0).cloneRange();
  $("noteLinkText").value=sel?.toString()||"";$("noteLinkUrl").value="";dialog.hidden=false;$("noteLinkUrl").focus();
}
function closeNoteLinkDialog(){const d=$("noteLinkDialog");if(d)d.hidden=true;$("lessonNotes")?.focus()}
function confirmNoteLink(){
  const box=$("lessonNotes"),text=$("noteLinkText").value.trim(),url=$("noteLinkUrl").value.trim();if(!box)return;
  if(!(url.startsWith("https://")||url.startsWith("http://")||url.startsWith("mailto:"))){toast("Enter a valid web or email address.","warning");$("noteLinkUrl").focus();return}
  box.focus();const range=window.__pylearnNoteRange;
  if(range&&box.contains(range.commonAncestorContainer)){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)}
  const sel=window.getSelection();
  if(sel?.toString())document.execCommand("createLink",false,url);
  else{const safeText=(text||url).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),safeUrl=url.replace(/&/g,"&amp;").replace(/"/g,"&quot;");document.execCommand("insertHTML",false,'<a href="'+safeUrl+'">'+safeText+'</a>')}
  closeNoteLinkDialog();handleNoteInput();
}
function insertNoteTable(rows,cols){
  const box=$("lessonNotes");if(!box||box.getAttribute("contenteditable")!=="true")return;box.focus();
  const range=window.__pylearnNoteRange;if(range&&box.contains(range.commonAncestorContainer)){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)}
  let table="<table><tbody>";
  for(let r=0;r<rows;r++){table+="<tr>";for(let c=0;c<cols;c++)table+=r===0?"<th>Heading</th>":"<td>Write here</td>";table+="</tr>"}
  table+="</tbody></table><p><br></p>";document.execCommand("insertHTML",false,table);handleNoteInput();
}
function formatLessonNote(kind,value){
  const box=$("lessonNotes");if(!box||box.getAttribute("contenteditable")!=="true")return;box.focus();
  const range=window.__pylearnNoteRange;if(range&&box.contains(range.commonAncestorContainer)){const sel=window.getSelection();sel.removeAllRanges();sel.addRange(range)}
  const sel=window.getSelection();
  if(kind==="block"){if(value)document.execCommand("formatBlock",false,value)}
  else if(kind==="bullet")document.execCommand("insertUnorderedList",false,null);
  else if(kind==="number")document.execCommand("insertOrderedList",false,null);
  else if(kind==="check")document.execCommand("insertHTML",false,'<ul><li><input type="checkbox"> Task</li></ul><p><br></p>');
  else if(kind==="code"){const selected=sel?.toString()||"code",safe=selected.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");document.execCommand("insertHTML",false,"<code>"+safe+"</code>")}
  else if(kind==="rule")document.execCommand("insertHorizontalRule",false,null);
  else if(kind==="color")document.execCommand("foreColor",false,value);
  else if(kind==="highlight"){const applied=document.execCommand("hiliteColor",false,value);if(!applied)document.execCommand("backColor",false,value)}
  else{const commands={bold:"bold",italic:"italic",underline:"underline",strike:"strikeThrough",superscript:"superscript",subscript:"subscript",indent:"indent",outdent:"outdent",alignLeft:"justifyLeft",alignCenter:"justifyCenter",alignRight:"justifyRight",undo:"undo",redo:"redo",clearFormat:"removeFormat"};if(commands[kind])document.execCommand(commands[kind],false,null)}
  updateNoteCharacterCount();handleNoteInput();
}
function renderSavedNotesList(){
  const list=$("savedNotesList"), count=$("savedNoteCount"), search=($("noteLibrarySearch")?.value||"").trim().toLowerCase();
  if(!list) return;
  const localNotes=readLocalJSON("pylearn_notes",{});
  notes={...(notes||{}),...localNotes};
  const entries=Object.entries(notes).filter(([id,value])=>String(value||"").trim() && lessons[Number(id)])
    .map(([id,value])=>({id:Number(id),value:String(value),updatedAt:Number(readMap(NOTE_META_KEY)[id]?.updatedAt||0)}))
    .sort((a,b)=>b.updatedAt-a.updatedAt);
  if(count) count.textContent=entries.length+" note"+(entries.length===1?"":"s");
  const filtered=entries.filter(entry=>{
    const lesson=lessons[entry.id];
    return !search || (lesson.title+" "+lesson.short+" "+notePlainText(entry.value)).toLowerCase().includes(search);
  });
  list.replaceChildren();
  if(!filtered.length){
    const empty=document.createElement("div");
    empty.className="study-empty";
    empty.textContent=entries.length?"No notes match that search.":"No notes yet. Write your first lesson note below.";
    list.appendChild(empty);
    return;
  }
  filtered.forEach(entry=>{
    const lesson=lessons[entry.id], button=document.createElement("button");
    button.type="button";
    button.className="saved-note-item";
    button.addEventListener("click",()=>openSavedNote(entry.id));
    const heading=document.createElement("span");
    heading.className="saved-note-title";
    heading.textContent=String(entry.id+1).padStart(2,"0")+" · "+lesson.title;
    const preview=document.createElement("span");
    preview.className="saved-note-preview";
    preview.textContent=notePlainText(entry.value);
    button.append(heading,preview);
    list.appendChild(button);
  });
}
function openSavedNote(index){
  if(!lessons[index]) return;
  selectLesson(index);
  renderStudyTools();
  const section=$("studyTools");
  if(section) section.scrollIntoView({behavior:"smooth",block:"start"});
  const box=$("lessonNotes");
  if(box) setTimeout(()=>box.focus({preventScroll:true}),350);
}
function openStudyLesson(i){selectLesson(i); setTimeout(()=>go("learn"),120)}
function openInsightLesson(i,tag){selectLesson(i);setTimeout(()=>{go("learn");if(tag==="PRACTISE"||tag==="REVISIT")go("challenge");},120)}
function searchLessons(){
  const q=($("lessonSearch")?.value||"").trim().toLowerCase();
  const results=$("searchResults"), count=$("searchCount"); if(!results||!count)return;
  if(!q){results.innerHTML='<div class="search-empty">🔎 Search for a topic like <b>loops</b>, <b>functions</b>, <b>JSON</b>, or <b>errors</b>.</div>';count.textContent="0 results";return;}
  const matches=lessons.map((x,i)=>({x,i,text:[x.title,x.short,x.intro,x.idea,x.analogy,...x.objectives,x.challenge.title,x.challenge.prompt].join(" ").toLowerCase()})).filter(r=>r.text.includes(q));
  count.textContent=`${matches.length} result${matches.length===1?"":"s"}`;
  results.innerHTML=matches.length?matches.map(({x,i})=>`<button class="search-result ${isUnlocked(i)?"":"locked-result"}" ${isUnlocked(i)?`onclick="openStudyLesson(${i})"`:"disabled"}><span>${x.level}</span><b>${String(i+1).padStart(2,"0")} · ${x.title}</b><small>${isUnlocked(i)?"Open lesson →":"🔒 Complete previous lessons to open"}</small></button>`).join(""):'<div class="search-empty">No lessons matched that search. Try another Python concept.</div>';
}
function renderStudyTools(){
  const list=$("bookmarkList"), count=$("bookmarkCount"), note=$("lessonNotes");
  if(count) count.textContent=bookmarks.length;
  if(note){
    note.setAttribute("contenteditable",currentCloudUser?"true":"false");
    note.setAttribute("aria-disabled",String(!currentCloudUser));
    if(document.activeElement!==note) note.innerHTML=sanitizeNoteHTML(notes[String(current)]||"");
  }
  const title=$("noteLessonTitle");
  if(title) title.textContent=lessons[current]?"Notes for "+lessons[current].title:"Your lesson notes";
  const help=$("notesHelp");
  if(help) help.textContent=currentCloudUser?"Notes save automatically and sync across your signed-in devices.":"Sign in to create and sync your lesson notebook.";
  if(list) list.innerHTML=bookmarks.length?bookmarks.map(i=>{const x=lessons[i]; return `<div class="bookmark-item"><button onclick="openStudyLesson(${i})"><span>🔖</span><div><b>${String(i+1).padStart(2,"0")} · ${x.title}</b><small>${x.short}</small></div></button><button class="remove-bookmark" onclick="removeBookmark(${i})" aria-label="Remove bookmark">×</button></div>`}).join(""):'<div class="study-empty">No bookmarks yet. Bookmark a lesson when you want to review it later.</div>';
  updateNoteCharacterCount();
  updateNoteStatus();
  renderSavedNotesList();
}
function removeBookmark(i){bookmarks=bookmarks.filter(x=>x!==i);const deletions=readMap(BOOKMARK_DELETIONS_KEY);deletions[String(i)]=Date.now();appStorage.setItem(BOOKMARK_DELETIONS_KEY,JSON.stringify(deletions));saveBookmarks();renderStudyTools();renderLessonBookmark();toast("Bookmark removed");}
function toast(message,type="info"){
  const el=$("toast"); if(!el) return;
  const icons={success:"✓",error:"!",warning:"⚠",info:"✦"};
  const queue=window.__toastQueue||(window.__toastQueue=[]);
  queue.push({message:String(message),type});
  if(window.__toastActive) return;
  const showNext=()=>{
    const item=queue.shift();
    if(!item){window.__toastActive=false;return;}
    window.__toastActive=true;
    el.dataset.type=item.type;
    $("toastIcon").textContent=icons[item.type]||icons.info;
    $("toastMessage").textContent=item.message;
    el.classList.add("show");
    clearTimeout(window.__toast);
    window.__toast=setTimeout(()=>{
      el.classList.remove("show");
      window.__toast=setTimeout(showNext,220);
    },2600);
  };
  showNext();
}
function celebrate(title,message,xp=0,eyebrow="NICE WORK!"){
  const modal=$("celebrationModal"); if(!modal) {toast(title,"success");return;}
  $("celebrationEyebrow").textContent=eyebrow;
  $("celebrationTitle").textContent=title;
  $("celebrationMessage").textContent=message;
  $("celebrationReward").hidden=!(Number(xp)>0);
  if(Number(xp)>0) $("celebrationXp").textContent="+"+Number(xp)+" XP";
  modal.hidden=false;
  requestAnimationFrame(()=>modal.classList.add("show"));
  document.body.classList.add("celebration-open");
  $("celebrationDone").focus();
}
function closeCelebration(){
  const modal=$("celebrationModal"); if(!modal)return;
  modal.classList.remove("show");
  document.body.classList.remove("celebration-open");
  setTimeout(()=>{
    modal.hidden=true;
    const pending=window.__pendingLevelUp;
    if(pending){
      window.__pendingLevelUp=null;
      setTimeout(()=>celebrate(pending.title,pending.message,0,pending.eyebrow),80);
    }
  },180);
}

function makeWorker(){
  const worker=new Worker("python-worker.js", {type:"module"});
  pythonWorker=worker;
  worker.onmessage=(e)=>{
    const m=e.data||{};
    if(m.type==="ready"){
      pythonReady=true;
      pythonLoading=null;
      $("status").textContent="● Python ready";
      $("status").classList.add("ready");
      $("output").style.color="";
      $("output").textContent="Python is ready. Write code and press Run Python.";
      $("runtimeNote").textContent="Python runs in a separate browser worker, so long-running code should not freeze the page. Internet is needed when the engine is first downloaded.";
      $("retryPy").disabled=false;
    }else if(m.type==="stdout"){
      appendOutput(m.text||"");
    }else if(m.type==="run-result"){
      if(runTimer){clearTimeout(runTimer);runTimer=null;}
      activeOutput=m.output||activeOutput;
      $("output").style.color="";
      $("output").textContent=activeOutput.trim()?activeOutput:"Program finished with no printed output.";
      state.runs+=1; runCount++; save(); renderLessons();
      $("runCount").textContent=`Run ${runCount}`;
      finishRunButton();
    }else if(m.type==="run-error"){
      if(runTimer){clearTimeout(runTimer);runTimer=null;}
      $("output").style.color="var(--red)";
      $("output").textContent=m.error||"Python error.";
      finishRunButton();
    }else if(m.type==="check-result"){
      if(window.__challengeCheckResolve){ const resolve=window.__challengeCheckResolve; window.__challengeCheckResolve=null; resolve(m.result); }
    }else if(m.type==="error"){
      if(window.__challengeCheckResolve){ const resolve=window.__challengeCheckResolve; window.__challengeCheckResolve=null; resolve({ok:false,output:"ERROR: "+(m.error||"Python worker error")}); }
      $("status").textContent="Python error";
    }
  };
  worker.onerror=(err)=>{
    pythonReady=false; pythonLoading=null;
    $("status").textContent="Python worker error";
    $("status").classList.remove("ready");
    if(window.__challengeCheckResolve){ const resolve=window.__challengeCheckResolve; window.__challengeCheckResolve=null; resolve({ok:false,output:"ERROR: Python worker failed."}); }
  };
  return worker;
}

function initPython(retry=false){
  const status=$("status"), out=$("output"), btn=$("retryPy");
  if(retry){
    if(pythonWorker) pythonWorker.terminate();
    pythonWorker=null; pythonReady=false; pythonLoading=null;
    if(runTimer){clearTimeout(runTimer);runTimer=null;}
  }
  if(pythonReady) return Promise.resolve();
  if(pythonLoading) return pythonLoading;
  status.textContent="Loading Python…"; status.classList.remove("ready");
  out.style.color=""; out.textContent="Downloading the Python engine…"; btn.disabled=true;
  const worker=makeWorker();
  pythonLoading=new Promise((resolve,reject)=>{
    const timeout=setTimeout(()=>{
      if(pythonWorker===worker){worker.terminate();pythonWorker=null;}
      pythonReady=false; pythonLoading=null; btn.disabled=false;
      status.textContent="Python timed out"; status.classList.remove("ready");
      out.textContent="Python took too long to load. Check your internet connection, then press “Retry Python engine”.";
      reject(new Error("Python engine timed out."));
    },45000);
    const original=worker.onmessage;
    worker.onmessage=(e)=>{
      original(e);
      if(e.data?.type==="ready"){clearTimeout(timeout);resolve();}
    };
  }).catch(()=>{}).finally(()=>{btn.disabled=false;});
  worker.postMessage({type:"init"});
  return pythonLoading;
}

function appendOutput(s){ activeOutput += String(s); $("output").textContent=activeOutput; }
function nextInputLine(){
  const box=$("stdin");
  const lines=(box?.value||"").split(/\r?\n/);
  const index=Number(box?.dataset.index||0);
  if(index < lines.length && lines[index] !== undefined){
    box.dataset.index=String(index+1);
    appendOutput(`\n[input ${index+1}] ${lines[index]}\n`);
    return lines[index];
  }
  throw new Error("input() needs another line in the Program Input box. Add one line per input() call, then run again.");
}

function resetInputQueue(){ if($("stdin")) $("stdin").dataset.index="0"; }
function finishRunButton(){const b=$("run");b.disabled=false;b.textContent="▶ Run Python"}

const today = () => new Intl.DateTimeFormat("en-CA", {timeZone:"Africa/Addis_Ababa"}).format(new Date());

function updateStreak(){
  const d=today();
  if(state.lastDay!==d){
    const previous = new Intl.DateTimeFormat("en-CA", {timeZone:"Africa/Addis_Ababa"}).format(new Date(Date.now()-86400000));
    state.streak = state.lastDay===previous ? state.streak+1 : 1;
    state.lastDay=d; save();
  }
}

function isUnlocked(i){return !currentCloudUser || i===0 || state.done.includes(i-1)}
const XP_PER_LEVEL = 100;
function getLevelInfo(totalXp=state.xp){
  const xp=Math.max(0,Math.floor(Number(totalXp)||0));
  const level=Math.floor(xp/XP_PER_LEVEL)+1;
  const tiers=[
    {min:1,max:2,title:"Beginner",description:"Building your Python foundations"},
    {min:3,max:5,title:"Builder",description:"Turning ideas into working code"},
    {min:6,max:9,title:"Python Explorer",description:"Exploring more powerful Python skills"},
    {min:10,max:Infinity,title:"Python Creator",description:"Combining skills to create bigger projects"}
  ];
  const tier=tiers.find(item=>level>=item.min&&level<=item.max)||tiers[tiers.length-1];
  const levelStart=(level-1)*XP_PER_LEVEL;
  const nextLevelXp=level*XP_PER_LEVEL;
  return {level,title:tier.title,description:tier.description,totalXp:xp,levelStart,nextLevelXp,progress:xp-levelStart,remaining:nextLevelXp-xp};
}
function levelName(){const info=getLevelInfo();return `Level ${info.level} · ${info.title}`}

function projectUnlocked(p){ return state.done.length >= p.req; }
function saveProjects(){ uiStorage.setItem("pylearn_projects",JSON.stringify(projectState)); }
function renderProjects(){
  const grid=$("projectsGrid"), summary=$("projectSummary");
  if(!grid) return;
  const ready=projects.filter(projectUnlocked).length, completed=projects.filter(p=>projectState[p.id]).length;
  summary.innerHTML=`<div><strong>Build path</strong><br><span>${completed}/${projects.length} projects completed · ${ready}/${projects.length} unlocked</span></div><div>Learn → Practice → <strong>Build</strong></div>`;
  grid.innerHTML=projects.map(p=>{
    const unlocked=projectUnlocked(p), done=!!projectState[p.id];
    const status=done?"✓ Completed":unlocked?"🔓 Ready to build":`🔒 Complete ${p.req} lessons`;
    return `<article class="${unlocked?"":"locked"}"><div class="project-icon">${p.icon}</div><span>${p.level}</span><h3>${p.title}</h3><p>${p.skills}</p><div class="project-status ${done?"done":unlocked?"ready":"locked"}">${status}</div><br><button ${unlocked?`onclick="openProject('${p.id}')"`:"disabled"}>${done?"Open project →":unlocked?"Start project →":"Locked"}</button></article>`;
  }).join("");
}
function openProject(id){
  const p=projects.find(x=>x.id===id); if(!p || !projectUnlocked(p)) return;
  activeProject=p;
  $("projectLab").hidden=false;
  $("projectLabTitle").textContent=`${p.icon} ${p.title}`;
  $("projectLabIntro").textContent=`${p.level} project · Uses: ${p.skills}`;
  $("projectMission").textContent=p.mission;
  $("projectHints").textContent=p.hints;
  $("projectChecklist").innerHTML=p.checklist.map((x,i)=>`<div class="project-check"><span>□</span><div>${x}</div></div>`).join("");
  $("projectCompleteBtn").textContent=projectState[p.id]?"✓ Project completed":"✓ Mark project complete";
  $("projectCompleteBtn").disabled=!!projectState[p.id];
  $("projectCompleteBtn").onclick=()=>completeProject(p.id);
  $("projectOpenPlayground").onclick=()=>openProjectInPlayground(p);
  $("projectLab").scrollIntoView({behavior:"smooth",block:"start"});
}
function closeProjectLab(){ $("projectLab").hidden=true; activeProject=null; }
function completeProject(id){
  if(projectState[id]) return;
  projectState[id]=true; saveProjects(); save();
  renderProjects(); renderLessons(); celebrate("Project completed!","You finished "+(projects.find(x=>x.id===id)?.title||"your project")+". That is a real step forward!",0,"PROJECT BUILDER");
  openProject(id);
}
function openProjectInPlayground(p){
  $("editor").value=p.starter;
  go("playground"); toast(`${p.title} loaded into the playground.`);
}

function renderLessons(){
  const nextIndex=lessons.findIndex((_,i)=>!state.done.includes(i));
  $("lessons").innerHTML=lessons.map((x,i)=>{
    const unlocked=isUnlocked(i), done=state.done.includes(i);
    let status=done?"✓ Completed":(unlocked?(i===current?"● Current":"▶ Unlocked"): `🔒 Complete lesson ${i}`);
    return `<button class="lesson ${i===current?"active":""} ${done?"done":""} ${unlocked?"":"locked"}" ${unlocked?`onclick="selectLesson(${i})"`:"disabled"} aria-label="${x.title} — ${status}">
      <b>${String(i+1).padStart(2,"0")}</b><span>${x.title.split(":")[0]}<small>${x.short}</small><em>${status}</em></span><i>${done?"✓":unlocked?"▶":"🔒"}</i>
    </button>`;
  }).join("");

  const pct=Math.round(state.done.length/lessons.length*100);
  $("bar").style.width=pct+"%"; $("percent").textContent=pct+"%"; $("pathPct").textContent=pct+"%";
  $("done").textContent=`${state.done.length}/${lessons.length}`; $("xp").textContent=state.xp;
  $("heroProgressBar").style.width=pct+"%"; $("heroProgressText").textContent=pct+"%";
  $("heroProgressTrack").setAttribute("aria-valuenow",String(pct));
  $("progressEncouragement").textContent=pct===0?"Your first lesson is waiting. Start learning and watch your progress grow.":pct===100?"You've completed the beginner path. Your next chapter starts with a project.":`You're building momentum. ${lessons.length-state.done.length} lessons left in this path.`;
  $("streak").textContent=state.streak; $("streakText").textContent=state.streak?`${state.streak} day${state.streak===1?"":"s"} in a row`:"Start learning today";
  $("levelText").textContent=levelName();
  $("goalText").textContent=nextIndex===-1?"Path complete — start a project!":`Finish lesson ${nextIndex+1}: ${lessons[nextIndex].title.split(":")[0]}`;
  $("pathHint").textContent=nextIndex===-1?"You completed the full current path.":`Next up: Lesson ${String(nextIndex+1).padStart(2,"0")} — ${lessons[nextIndex].short}`;
  $("pathNext").innerHTML=nextIndex===-1?`<div class="path-next-card complete"><b>🎉 Beginner path complete!</b><span>You've finished every current lesson.</span></div>`:`<div class="path-next-card"><small>NEXT UP</small><b>Lesson ${String(nextIndex+1).padStart(2,"0")} · ${lessons[nextIndex].title.split(":")[0]}</b><span>${isUnlocked(nextIndex)?"🔓 Unlocked — tap the lesson to continue.":`🔒 Complete lesson ${nextIndex} to unlock this.`}</span></div>`;
  $("badgeCount").textContent=badges.filter(b=>b.test(state)).length;
  renderBadges();
  renderRoadmap();
  renderDashboard();
  renderProjects();
}

function continueLearning(){
  const nextIndex=lessons.findIndex((_,i)=>!state.done.includes(i));
  if(nextIndex===-1){go("projects");return}
  if(!isUnlocked(nextIndex)){go("learn");toast("Finish the current lesson to unlock the next step.");return}
  selectLesson(nextIndex); go("learn");
}

function renderLearningInsights(){
  const list=$("insightsList");
  if(!list) return;
  const items=[];
  const nextIndex=lessons.findIndex((_,i)=>!state.done.includes(i));
  lessons.forEach((lesson,i)=>{
    if(state.quiz.includes(i)&&!state.challenges.includes(i)){
      items.push({i,tag:"PRACTISE",title:`Try the challenge: ${lesson.short}`,text:"You passed the quick check. Try the practical challenge to apply the idea.",action:"Open challenge"});
    }else if(state.done.includes(i)&&!state.challenges.includes(i)){
      items.push({i,tag:"REVISIT",title:`Finish practising: ${lesson.short}`,text:"This lesson is marked complete, but its challenge is still open.",action:"Open challenge"});
    }
  });
  if(nextIndex!==-1){
    const lesson=lessons[nextIndex];
    items.push({i:nextIndex,tag:"CONTINUE",title:`Continue learning: ${lesson.short}`,text:"This is the next lesson in your learning path.",action:"Open lesson"});
  }
  const chosen=items.filter((item,index)=>items.findIndex(x=>x.i===item.i&&x.tag===item.tag)===index).slice(0,3);
  if(!chosen.length){
    list.innerHTML='<div class="insight-empty"><b>Great progress!</b><p>You have completed the current lessons and their challenges. Explore Projects to put your Python skills to use.</p></div>';
    return;
  }
  list.innerHTML=chosen.map(item=>`<div class="insight-item"><span class="insight-tag">${item.tag}</span><div class="insight-copy"><b>${item.title}</b><p>${item.text}</p></div><button class="ghost" onclick="openInsightLesson(${item.i}, '${item.tag}')">${item.action} →</button></div>`).join("");
}

const learningMissions = [
  {id:"lessons",icon:"📚",title:"Build your foundations",description:"Complete any 3 Python lessons.",goal:3,progress:()=>state.done.length,section:"learn",action:"Open lessons"},
  {id:"quizzes",icon:"🧠",title:"Check your understanding",description:"Master the quick checks in 2 lessons.",goal:2,progress:()=>state.quiz.length,section:"learn",action:"Try a quiz"},
  {id:"challenges",icon:"⚔️",title:"Solve the challenges",description:"Successfully solve 2 coding challenges.",goal:2,progress:()=>state.challenges.length,section:"learn",action:"Try a challenge"}
];

function renderMissions(){
  const host=$("missionsList");
  if(!host) return;
  const completed=learningMissions.filter(m=>m.progress()>=m.goal).length;
  const summary=$("missionsSummary");
  if(summary) summary.textContent=`${completed} of ${learningMissions.length} missions complete`;
  host.innerHTML=learningMissions.map(m=>{
    const value=Math.min(m.goal,Math.max(0,m.progress()));
    const done=value>=m.goal;
    const pct=Math.round(value/m.goal*100);
    return `<article class="mission-card ${done?"mission-done":""}">
      <div class="mission-icon" aria-hidden="true">${m.icon}</div>
      <div class="mission-copy"><div class="mission-title-row"><h3>${m.title}</h3><span>${done?"✓ COMPLETE":`${value}/${m.goal}`}</span></div>
        <p>${m.description}</p>
        <div class="mission-track" role="progressbar" aria-label="${m.title} progress" aria-valuemin="0" aria-valuemax="${m.goal}" aria-valuenow="${value}"><i style="width:${pct}%"></i></div>
      </div>
      <button class="ghost mission-action" ${done?"disabled":`onclick="openMission('${m.id}')"`}>${done?"Completed":m.action+" →"}</button>
    </article>`;
  }).join("");
}

function openMission(id){
  const targets={
      quizzes:()=>lessons.findIndex((_,i)=>isUnlocked(i)&&!state.quiz.includes(i)),
    challenges:()=>lessons.findIndex((_,i)=>isUnlocked(i)&&!state.challenges.includes(i))
  };
  let index;
  if(id==="lessons") index=lessons.findIndex((_,i)=>isUnlocked(i)&&!state.done.includes(i));
  else index=targets[id]?.();
  if(index===undefined||index<0){
    if(id==="lessons") go("learn");
    else toast("You have completed the available steps for this mission.");
    return;
  }
  selectLesson(index);
  go("learn");
  if(id==="quizzes") $("quizCard")?.scrollIntoView({behavior:"smooth",block:"center"});
  if(id==="challenges") $("challengeTitle")?.scrollIntoView({behavior:"smooth",block:"center"});
}

function renderDashboard(){
  const total=lessons.length;
  const completed=state.done.length;
  const pct=Math.round(completed/total*100);
  const degrees=Math.round(pct*3.6);
  const ring=$("progressRing");
  if(ring) ring.style.background=`conic-gradient(var(--purple2) 0deg ${degrees}deg, var(--line) ${degrees}deg 360deg)`;
  $("dashboardPercent").textContent=pct+"%";
  $("dashboardBar").style.width=pct+"%";
  $("dashLessons").textContent=`${completed}/${total}`;
  $("dashQuizzes").textContent=`${state.quiz.length}/${total}`;
  $("dashChallenges").textContent=`${state.challenges.length}/${total}`;
  $("dashStreak").textContent=`${state.streak} ${state.streak===1?"day":"days"}`;
  const levelInfo=getLevelInfo();
  $("dashboardLevel").textContent=`Level ${levelInfo.level} · ${levelInfo.title}`;
  $("dashboardXp").textContent=`${levelInfo.totalXp} XP`;
  $("dashboardXpBar").style.width=levelInfo.progress+"%";
  $("dashboardNextXp").textContent=`${levelInfo.remaining} XP to Level ${levelInfo.level+1}`;
  $("dashboardLevelHint").textContent=`${levelInfo.progress}/${XP_PER_LEVEL} XP in this level · ${levelInfo.description}.`;

  const nextIndex=lessons.findIndex((_,i)=>!state.done.includes(i));
  if(nextIndex===-1){
    $("dashboardPathTitle").textContent="Path complete!";
    $("dashboardPathText").textContent="You finished all current lessons. Your next step is to build a project.";
    $("continueTitle").textContent="Begin building";
    $("continueText").textContent="Your current learning path is complete. Explore projects next.";
    $("continueButton").textContent="View projects →";
    $("continueCard").classList.add("complete");
  }else{
    const x=lessons[nextIndex];
    $("dashboardPathTitle").textContent=`Lesson ${String(nextIndex+1).padStart(2,"0")} · ${x.title.split(":")[0]}`;
    $("dashboardPathText").textContent=`${completed} of ${total} lessons mastered. ${Math.max(0, total-completed)} lesson${total-completed===1?"":"s"} remaining.`;
    $("continueTitle").textContent=`Continue: ${x.title.split(":")[0]}`;
    $("continueText").textContent=x.intro;
    $("continueButton").textContent="Open lesson →";
    $("continueCard").classList.remove("complete");
  }
  renderLearningInsights();
  renderMissions();
  renderCosmetics();
}

const learningMapStages = [
  {id:"fundamentals",number:"01",title:"Python foundations",subtitle:"Start with the building blocks of Python.",start:0,end:5},
  {id:"core",number:"02",title:"Core Python",subtitle:"Turn the basics into reusable skills.",start:5,end:8},
  {id:"intermediate",number:"03",title:"Explore further",subtitle:"Work with richer data, files, objects and APIs.",start:8,end:14}
];

function openMapLesson(index){
  if(!isUnlocked(index)){toast("Complete the previous lesson to unlock this one.");return}
  selectLesson(index);
  go("learn");
}

function renderLearningMap(){
  const host=$("learningMap");
  if(!host) return;
  const completed=state.done.filter(i=>i>=0&&i<lessons.length).length;
  const overallText=$("mapOverallText"), overallFill=$("mapOverallFill");
  if(overallText) overallText.textContent=`${completed} of ${lessons.length} lessons completed`;
  if(overallFill) overallFill.style.width=`${Math.round(completed/lessons.length*100)}%`;
  const stageMarkup=learningMapStages.map(stage=>{
    const stageLessons=lessons.slice(stage.start,stage.end);
    const stageDone=stageLessons.filter((_,offset)=>state.done.includes(stage.start+offset)).length;
    const stagePct=Math.round(stageDone/stageLessons.length*100);
    const stageUnlocked=isUnlocked(stage.start);
    const stageClass=stageDone===stageLessons.length?"map-stage-complete":stageUnlocked?"map-stage-active":"map-stage-locked";
    const nodes=stageLessons.map((lesson,offset)=>{
      const index=stage.start+offset, done=state.done.includes(index), unlocked=isUnlocked(index);
      const currentNode=index===current&&!done;
      const status=done?"Completed":currentNode?"Current lesson":unlocked?"Available":"Locked";
      const nodeClass=done?"map-node-done":currentNode?"map-node-current":unlocked?"map-node-open":"map-node-locked";
      return `<button class="map-node ${nodeClass}" ${unlocked?`onclick="openMapLesson(${index})"`:"disabled"} aria-label="Lesson ${index+1}: ${lesson.title} — ${status}" title="${unlocked?"Open "+lesson.title:"Complete the previous lesson to unlock this"}">
        <span class="map-node-number">${String(index+1).padStart(2,"0")}</span>
        <span class="map-node-copy"><b>${lesson.short||lesson.title}</b><small>${status}</small></span>
        <span class="map-node-status" aria-hidden="true">${done?"✓":currentNode?"▶":unlocked?"→":"🔒"}</span>
      </button>`;
    }).join("");
    return `<section class="map-stage ${stageClass}" aria-labelledby="map-stage-${stage.id}">
      <div class="map-stage-head"><span class="map-stage-number">${stage.number}</span>
        <div class="map-stage-title"><h3 id="map-stage-${stage.id}">${stage.title}</h3><p>${stage.subtitle}</p></div>
        <strong>${stageDone}/${stageLessons.length}</strong>
      </div>
      <div class="map-stage-progress"><i style="width:${stagePct}%"></i></div>
      <div class="map-node-grid">${nodes}</div>
    </section>`;
  }).join("");
  const readyProjects=projects.filter(projectUnlocked).length, totalProjects=projects.length;
  const completedProjects=projects.filter(project=>!!projectState[project.id]).length;
  const buildClass=readyProjects===0?"map-stage-locked":completedProjects===totalProjects?"map-stage-complete":"map-stage-active";
  host.innerHTML=stageMarkup+`<section class="map-stage map-build-stage ${buildClass}">
    <div class="map-stage-head"><span class="map-stage-number">04</span>
      <div class="map-stage-title"><h3>Build something real</h3><p>Put your Python skills to work in guided projects.</p></div>
      <strong>${completedProjects}/${totalProjects}</strong>
    </div>
    <div class="map-stage-progress"><i style="width:${totalProjects?Math.round(completedProjects/totalProjects*100):0}%"></i></div>
    <div class="map-build-summary"><span>🔧 ${readyProjects} of ${totalProjects} projects unlocked</span><button class="ghost" onclick="go('projects')">Explore projects →</button></div>
  </section>`;
}

function renderRoadmap(){
  renderLearningMap();
}

function renderBadges(){
  const earned=badges.filter(b=>currentCloudUser ? cloudAchievements.includes(b.id) : b.test(state)).length;
  const summary=$("badgeSummary");
  const remaining=badges.length-earned;
  if(summary) summary.textContent=`${earned} of ${badges.length} badges earned · ${remaining} to go`;
  const collectionPct=Math.round(earned/badges.length*100);
  const collectionLabel=$("badgeProgressLabel");
  const collectionFill=$("badgeCollectionFill");
  const collectionHint=$("badgeCollectionHint");
  if(collectionLabel) collectionLabel.textContent=`${earned}/${badges.length} · ${collectionPct}%`;
  if(collectionFill) collectionFill.style.width=`${collectionPct}%`;
  if(collectionHint) collectionHint.textContent=earned===badges.length
    ? "Every achievement collected. Your next chapter is waiting."
    : `${remaining} achievement${remaining===1?"":"s"} still to discover. Keep learning at your own pace.`;
  $("badges").innerHTML=badges.map(b=>{
    const isEarned=currentCloudUser ? cloudAchievements.includes(b.id) : b.test(state);
    const [value,total]=b.progress(state);
    const pct=Math.round(value/total*100);
    return `<article class="${isEarned?"earned":"locked-badge"}">
      <div class="badge-top"><span class="badge-status">${isEarned?"✓ EARNED":"🔒 LOCKED"}</span></div>
      <div class="medal">${b.medal}</div>
      <h3>${b.name}</h3><p>${b.desc}</p>
      <div class="badge-progress"><i style="width:${pct}%"></i></div>
      <small>${isEarned?"Achievement unlocked!":`${b.goal} · ${value}/${total}`}</small>
    </article>`;
  }).join("");
}

function selectLesson(i){
  if(!isUnlocked(i)){toast("Complete the previous lesson to unlock this one.");return}
  current=i; save(); renderLesson(); renderLessons(); renderLessonReview(); renderStudyTools();
  document.querySelector(".lesson-panel")?.scrollIntoView({behavior:"smooth",block:"start"});
}


function renderDeep(){
 const d=deepData[current]||deepData[0];
 $("steps").innerHTML=d.steps.map(s=>`<div class="step"><span class="step-num">${s[0]}</span><div><b>${s[1]}</b><p>${s[2]}</p></div></div>`).join("");
 $("mistakes").innerHTML=d.mistakes.map(m=>`<div class="mistake"><b>${m[0]}</b><p>${m[1]}</p></div>`).join("");
 $("recap").textContent=d.recap;
}
function challengeModeLabel(mode){return ({code:"✏️ CODE IT",debug:"🐛 FIX IT",predict:"🔮 PREDICT",fill:"🧩 FILL THE GAP",mcq:"🎯 CHOOSE ONE"}[mode]||"✏️ CODE IT")}
function renderChallengeUI(){
  const x=lessons[current].challenge, mode=x.mode||"code";
  $("challengeMode").textContent=challengeModeLabel(mode);
  $("challengeCode").value=x.starter||"";
  $("challengeCode").style.display=(mode==="mcq"||mode==="predict"||mode==="fill")?"none":"block";
  $("challengeCode").readOnly=false;
  const preview=$("challengePreview");
  preview.hidden=mode!=="predict";
  preview.textContent=mode==="predict"?(x.previewCode||x.starter||""):"";
  $("challengeChoiceArea").innerHTML=mode==="mcq"?(x.options||[]).map((o,i)=>`<button class="challenge-choice" onclick="answerChallengeChoice(${i})">${o}</button>`).join(""):"";
  $("challengeAnswerArea").innerHTML=mode==="predict"?`<input id="challengeAnswer" type="text" inputmode="text" autocomplete="off" placeholder="Type the output you predict…">`:mode==="fill"?`<label class="challenge-fill-label" for="challengeFillAnswer">Your missing line</label><textarea id="challengeFillAnswer" rows="3" spellcheck="false" placeholder="Write the missing Python line…"></textarea>`:"";
  const instructions=$("challengeInstructions");
  instructions.style.display=(mode==="mcq"||mode==="predict"||mode==="fill")?"block":"none";
  instructions.textContent=mode==="mcq"?"Choose one answer, then check it.":mode==="predict"?"Type the exact output you think the program will produce.":mode==="fill"?"Complete the missing line in the code, then check your answer.":"";
  window.__challengeChoice=null;
  $("hintBtn").style.display="inline-block";
  $("solutionBtn").style.display="inline-block";
}
function showHint(){$("practiceHint").textContent="💡 "+lessons[current].challenge.hint}
function showSolution(){
  const x=lessons[current].challenge;
  if((x.mode||"code")==="mcq"){ $("practiceHint").textContent="👀 The correct answer is: "+x.options[x.answer]; return; }
  if((x.mode||"code")==="predict"){ $("practiceHint").textContent="👀 Expected output: "+x.solution; return; }
  if((x.mode||"code")==="fill"){ const answer=$("challengeFillAnswer"); if(answer) answer.value=x.fillAnswer||""; $("practiceHint").textContent="👀 Missing line shown above. Study it, then try again."; return; }
  $("practiceHint").textContent="👀 Solution shown below. Study it, then try writing it yourself.";
  $("challengeCode").value=x.solution;
}
function answerChallengeChoice(choice){
  const x=lessons[current].challenge;
  document.querySelectorAll(".challenge-choice").forEach((b,i)=>{b.classList.toggle("correct",i===x.answer);b.classList.toggle("wrong",i===choice&&i!==x.answer)});
  window.__challengeChoice=choice;
}


function renderFoundationPractice(){
  const section=$("foundationPractice"), list=$("foundationPracticeList");
  if(!section||!list)return;
  const tasks=foundationPractice[current]||[];
  section.hidden=!tasks.length;
  list.replaceChildren();
  tasks.forEach((task,index)=>{
    const card=document.createElement("article"); card.className="foundation-practice-item";
    const title=document.createElement("h4"); title.textContent=(index+1)+". "+task.title;
    const prompt=document.createElement("p"); prompt.textContent=task.prompt;
    const code=document.createElement("pre"); code.textContent=task.starter;
    const actions=document.createElement("div"); actions.className="foundation-practice-actions";
    const load=document.createElement("button"); load.className="ghost"; load.type="button"; load.textContent="Open starter in playground";
    load.addEventListener("click",()=>{$("editor").value=task.starter;go("playground");toast("Practice starter loaded. Try completing it.");});
    const reveal=document.createElement("button"); reveal.className="ghost"; reveal.type="button"; reveal.textContent="Show example solution";
    const solution=document.createElement("pre"); solution.hidden=true; solution.textContent=task.solution;
    reveal.addEventListener("click",()=>{solution.hidden=!solution.hidden;reveal.textContent=solution.hidden?"Show example solution":"Hide example solution";});
    const hint=document.createElement("p"); hint.className="foundation-practice-hint"; hint.textContent="Hint: "+task.hint;
    actions.append(load,reveal); card.append(title,prompt,code,actions,solution,hint); list.append(card);
  });
}

function renderLesson(){
  const x=lessons[current];
  renderDeep();
  renderFoundationPractice();
  $("levelTag").textContent=x.level; $("number").textContent=`LESSON ${String(current+1).padStart(2,"0")} / ${String(lessons.length).padStart(2,"0")}`;
  $("title").textContent=x.title; $("intro").textContent=x.intro; $("explain").textContent=x.idea; $("analogy").textContent=x.analogy;
  $("lessonCode").textContent=x.code; $("objectives").innerHTML=x.objectives.map(o=>`<li>${o}</li>`).join("");
  $("quizQuestion").textContent=x.quiz.q; $("quizOptions").innerHTML=x.quiz.options.map((o,i)=>`<button class="quiz-option" onclick="answerQuiz(${i})">${o}</button>`).join("");
  $("quizFeedback").textContent=state.quiz.includes(current)?"✓ Quiz completed. "+x.quiz.explain:"";
  $("quizScore").textContent=state.quiz.includes(current)?"1/1":"0/1";
  quizAnswered=state.quiz.includes(current);
  $("completeBtn").textContent=state.done.includes(current)?"✓ Lesson completed":"Mark complete +20 XP";
  $("nextBtn").style.display=current<lessons.length-1 && state.done.includes(current)?"inline-block":"none";
  $("challengeTitle").textContent=`Challenge: ${x.challenge.title}`;
  $("challengePrompt").textContent=x.challenge.prompt; $("challengeHint").textContent=x.challenge.hint; $("challengeLevel").textContent=x.level;
  renderChallengeUI();
  renderLessonBookmark();
  renderStudyTools();
  $("practiceHint").textContent="";
  window.__challengeChoice=null;
  $("challengeResult").textContent=state.challenges.includes(current)?"✓ Challenge solved. +30 XP":"Write your solution, then check it.";
}

function answerQuiz(choice){
  if(currentCloudUser && state.quiz.includes(current)){toast("You already completed this quiz.");return}
  const x=lessons[current];
  const options=[...document.querySelectorAll(".quiz-option")];
  options.forEach((b,i)=>b.disabled=true);
  if(choice===x.quiz.answer){
    options[choice].classList.add("correct");
    $("quizFeedback").textContent="✓ Correct! "+x.quiz.explain;
    $("quizScore").textContent="1/1"; quizAnswered=true;
    if(currentCloudUser){
      state.quiz.push(current); save(); updateStreak(); renderLessons(); toast("+15 XP — quiz mastered!","success");
    } else {
      toast("Correct! Sign in to save quiz mastery and earn XP.","success");
    }
  }else{
    options[choice].classList.add("wrong"); options[x.quiz.answer].classList.add("correct");
    $("quizFeedback").textContent="Not quite. "+x.quiz.explain;
    setTimeout(()=>{options.forEach(b=>b.disabled=false)},700);
  }
}

function completeLesson(){
  if(!currentCloudUser){setAuthMessage("Sign in to save lesson completion and earn XP.","info");toast("Sign in to save your progress.");return}
  if(state.done.includes(current)){toast("Lesson already completed.");return}
  if(!quizAnswered){toast("Finish the quick check first.");return}
  state.done.push(current); updateStreak(); save(); renderLessons(); renderLesson(); celebrate("Lesson complete!","You mastered "+lessons[current].title+". Keep that momentum going!",20,"LESSON MASTERED");
}

function nextLesson(){
  if(current<lessons.length-1){selectLesson(current+1);go("learn")}
}

function updateEditorLineNumbers(){
  const editor=$("editor"), lines=$("editorLines"), gutter=$("editorGutter");
  if(!editor || !lines || !gutter) return;
  const count=editor.value.split("\n").length;
  lines.textContent=Array.from({length:count},(_,index)=>index+1).join("\n");
  gutter.scrollTop=editor.scrollTop;
}

function indentEditorSelection(outdent=false){
  const editor=$("editor");
  if(!editor) return;
  const value=editor.value, start=editor.selectionStart, end=editor.selectionEnd;
  const firstLineStart=value.lastIndexOf("\n",start-1)+1;
  const lastNewline=value.indexOf("\n",end);
  const lastLineEnd=lastNewline===-1?value.length:lastNewline;
  if(start===end){
    if(!outdent) editor.setRangeText("    ",start,end,"end");
    else {
      const before=value.slice(firstLineStart,start);
      const match=before.match(/(?: {1,4}|\t)$/);
      if(match) editor.setRangeText("",start-match[0].length,start,"end");
    }
    updateEditorLineNumbers();
    return;
  }
  const rows=value.slice(firstLineStart,lastLineEnd).split("\n");
  let firstDelta=0,totalDelta=0;
  const changed=rows.map((row,index)=>{
    if(!outdent){totalDelta+=4;if(index===0)firstDelta=4;return "    "+row;}
    const match=row.match(/^(?: {1,4}|\t)/);
    if(!match)return row;
    totalDelta-=match[0].length;
    if(index===0)firstDelta=-match[0].length;
    return row.slice(match[0].length);
  }).join("\n");
  editor.setRangeText(changed,firstLineStart,lastLineEnd,"select");
  editor.setSelectionRange(Math.max(firstLineStart,start+firstDelta),Math.max(firstLineStart,end+totalDelta));
  updateEditorLineNumbers();
}

function pythonCodeOutsideStrings(line){
  let code="", quote=null, triple=false, escaped=false;
  for(let i=0;i<line.length;i++){
    const ch=line[i], next=line[i+1], third=line[i+2];
    if(!quote && ch==="#") break;
    if(!quote && (ch==="'" || ch==='"')){
      if(next===ch && third===ch){quote=ch;triple=true;i+=2;continue;}
      quote=ch;triple=false;continue;
    }
    if(quote){
      if(escaped){escaped=false;continue;}
      if(ch==="\\"){escaped=true;continue;}
      if(triple && ch===quote && next===quote && third===quote){quote=null;triple=false;i+=2;continue;}
      if(!triple && ch===quote){quote=null;continue;}
      continue;
    }
    code+=ch;
  }
  return {code,openTriple:!!quote&&triple,quote};
}

function pythonLexicalState(text){
  const stack=[];
  let quote=null,triple=false,escaped=false,comment=false;
  for(let i=0;i<text.length;i++){
    const ch=text[i],next=text[i+1],third=text[i+2];
    if(comment){if(ch==="\n")comment=false;continue;}
    if(!quote && ch==="#"){comment=true;continue;}
    if(!quote && (ch==="'"||ch==='"')){
      if(next===ch&&third===ch){quote=ch;triple=true;i+=2;continue;}
      quote=ch;triple=false;continue;
    }
    if(quote){
      if(escaped){escaped=false;continue;}
      if(ch==="\\"){escaped=true;continue;}
      if(triple&&ch===quote&&next===quote&&third===quote){quote=null;triple=false;i+=2;continue;}
      if(!triple&&ch===quote){quote=null;continue;}
      continue;
    }
    if(ch==="("||ch==="["||ch==="{")stack.push({ch,index:i});
    else if(ch===")"||ch==="]"||ch==="}"){const expected={")":"(","]":"[","}":"{"}[ch];if(stack.length&&stack[stack.length-1].ch===expected)stack.pop();}
  }
  return {stack,insideTriple:!!quote&&triple};
}

function pythonHeaderKind(line){
  const code=pythonCodeOutsideStrings(line).code.trim();
  if(!code || !/:\s*$/.test(code)) return "";
  const match=code.match(/^(async\s+def|async\s+for|async\s+with|def|class|if|elif|else|for|while|try|except|finally|with|match|case)\b/);
  return match?match[1]:"";
}

function isPythonBlockHeader(line){
  return !!pythonHeaderKind(line);
}

function pythonClauseDedent(line,indent){
  const code=pythonCodeOutsideStrings(line).code.trim();
  if(indent<4) return 0;
  if(/^(elif|else|except|finally)\b/.test(code)) return 4;
  if(/^case\b/.test(code) && indent>=8) return 4;
  return 0;
}

function getPythonNextIndent(value,cursor){
  const lineStart=value.lastIndexOf("\n",cursor-1)+1;
  const before=value.slice(lineStart,cursor);
  const leading=(before.match(/^ */)||[""])[0].length;
  const current=before.trim();
  const state=pythonLexicalState(value.slice(0,cursor));
  if(state.insideTriple) return leading;

  if(state.stack.length){
    const opener=state.stack[state.stack.length-1];
    const openerLineStart=value.lastIndexOf("\n",opener.index-1)+1;
    const openerColumn=opener.index-openerLineStart;
    const afterOpener=value.slice(opener.index+1,cursor);
    const firstArgument=afterOpener.match(/\n[ \t]*(\S)/);
    if(firstArgument){
      const lineBreak=afterOpener.lastIndexOf("\n",afterOpener.indexOf(firstArgument[0]));
      const argumentPrefix=afterOpener.slice(lineBreak+1).match(/^[ \t]*/)[0];
      return argumentPrefix.length;
    }
    const firstLine=afterOpener.split("\n")[0];
    return openerColumn+(firstLine.trim()?firstLine.length-firstLine.trimStart().length+1:4);
  }

  let baseIndent=leading;
  const dedent=pythonClauseDedent(current,baseIndent);
  baseIndent=Math.max(0,baseIndent-dedent);
  if(!current) return Math.max(0,baseIndent-4);
  return baseIndent+(isPythonBlockHeader(current)?4:0);
}

function formatPastedPython(source){
  const normalized=source.replace(/\r\n?/g,"\n");
  const rows=normalized.split("\n");
  const nonblank=rows.filter(row=>row.trim());
  // Keep intentionally formatted code intact. Only infer indentation when every
  // nonblank line is flush-left; mixed/indented input is ambiguous and preserved.
  if(nonblank.length<2 || nonblank.some(row=>/^\s+/.test(row))) return source;

  const formatted=[];
  const suites=[];
  let tripleQuote=null;
  let bracketDepth=0;

  const clauseKind=code=>{
    if(/^(elif|else)\b/.test(code)) return "conditional";
    if(/^except\b/.test(code)) return "try";
    if(/^finally\b/.test(code)) return "try";
    if(/^case\b/.test(code)) return "match";
    return "";
  };
  const desiredIndent=code=>{
    const clause=clauseKind(code);
    if(clause){
      for(let i=suites.length-1;i>=0;i--){
        if(suites[i].kind===clause){
          const target=clause==="match"?suites[i].indent+4:suites[i].indent;
          suites.length=clause==="match"?i+1:i;
          return target;
        }
      }
    }
    if(/^return\b/.test(code)){
      const fn=[...suites].reverse().find(x=>x.kind==="function");
      if(fn) return fn.indent+4;
    }
    if(/^(break|continue)\b/.test(code)){
      const loop=[...suites].reverse().find(x=>x.kind==="loop");
      if(loop) return loop.indent+4;
    }
    return suites.length?suites[suites.length-1].indent+4:0;
  };
  const headerKind=code=>{
    const kind=pythonHeaderKind(code);
    if(!kind) return "";
    if(kind==="def"||kind==="async def") return "function";
    if(kind==="for"||kind==="async for"||kind==="while") return "loop";
    if(kind==="if"||kind==="elif"||kind==="else") return "conditional";
    if(kind==="try"||kind==="except"||kind==="finally") return "try";
    if(kind==="match") return "match";
    if(kind==="case") return "case";
    return "suite";
  };

  for(const raw of rows){
    if(!raw.trim()){formatted.push("");continue;}
    const lexical=pythonCodeOutsideStrings(raw);
    const code=lexical.code.trim();

    if(tripleQuote){
      formatted.push("    ".repeat(suites.length?suites[suites.length-1].indent/4+1:0)+raw.trim());
      if(raw.includes(tripleQuote.repeat(3))) tripleQuote=null;
      continue;
    }

    const indent=desiredIndent(code);
    formatted.push(" ".repeat(indent)+raw.trim());

    const quoteMatch=raw.match(/(?:^|[^\\])("""|''')/);
    if(quoteMatch && !raw.includes(quoteMatch[1]+quoteMatch[1][0])){
      tripleQuote=quoteMatch[1][0];
      continue;
    }

    const kind=headerKind(code);
    if(kind){
      if(kind==="case"){
        // Consecutive case clauses belong to the same match suite.
        while(suites.length && suites[suites.length-1].kind==="case") suites.pop();
      }
      suites.push({kind,indent});
    }
  }
  return formatted.join("\n");
}

function insertPythonEditorNewline(editor){
  if(!editor || editor.readOnly || editor.disabled) return;
  let value=editor.value;
  let start=editor.selectionStart, end=editor.selectionEnd;
  const lineStart=value.lastIndexOf("\n",start-1)+1;
  const before=value.slice(lineStart,start);
  const indent=(before.match(/^ */)||[""])[0].length;
  const dedent=pythonClauseDedent(before,indent);

  if(start===end && dedent>0){
    editor.setRangeText("",lineStart,lineStart+dedent,"start");
    start-=dedent;
    end=start;
  }

  value=editor.value;
  const nextIndent=getPythonNextIndent(value,start);
  editor.setRangeText("\n"+" ".repeat(nextIndent),start,end,"end");
  updateEditorLineNumbers();
}

function handlePythonEditorKeydown(event){
  const editor=event.currentTarget;
  if(event.key==="Tab"){
    event.preventDefault();
    indentEditorSelection(event.shiftKey);
    return;
  }
  if(event.key==="Enter" && !event.isComposing){
    event.preventDefault();
    insertPythonEditorNewline(editor);
    return;
  }
  if(event.key==="Backspace" && editor.selectionStart===editor.selectionEnd){
    const start=editor.selectionStart;
    const lineStart=editor.value.lastIndexOf("\n",start-1)+1;
    const before=editor.value.slice(lineStart,start);
    if(before.length>0 && /^ +$/.test(before)){
      event.preventDefault();
      const remove=before.length%4 || Math.min(4,before.length);
      editor.setRangeText("",start-remove,start,"end");
      updateEditorLineNumbers();
      return;
    }
  }
  if(event.key==="Home" && !event.shiftKey){
    const start=editor.selectionStart;
    const lineStart=editor.value.lastIndexOf("\n",start-1)+1;
    const line=editor.value.slice(lineStart);
    const firstContent=line.search(/\S/);
    if(firstContent>=0){
      const target=lineStart+(start===lineStart+firstContent?0:firstContent);
      if(target!==start){event.preventDefault();editor.setSelectionRange(target,target);}
    }
  }
}

function loadLesson(){ $("editor").value=lessons[current].code; updateEditorLineNumbers(); go("playground"); toast("Example loaded into the playground."); }
function starter(){ $("editor").value='name = "Python"\nprint(f"Hello, {name}!")\nprint("2 + 3 =", 2 + 3)'; updateEditorLineNumbers(); }
function clearEditor(){ $("editor").value=""; updateEditorLineNumbers(); }
function clearOutput(){ $("output").textContent="" }

async function runPython(){
  const btn=$("run"), out=$("output");
  if(!pythonReady || !pythonWorker){
    out.textContent="Loading Python…";
    await initPython();
    if(!pythonReady || !pythonWorker){ out.textContent="Python is not ready yet. Press Retry Python engine if needed."; return; }
  }
  btn.disabled=true; btn.textContent="Running…"; activeOutput=""; out.style.color=""; out.textContent=""; resetInputQueue();
  if(runTimer) clearTimeout(runTimer);
  runTimer=setTimeout(()=>{
    if(pythonWorker) pythonWorker.terminate();
    pythonWorker=null; pythonReady=false; pythonLoading=null; runTimer=null;
    out.style.color="var(--red)";
    out.textContent="⏱️ Your program ran for more than 8 seconds and was stopped.\n\nThe Python worker was restarted so the rest of PyLearn stays responsive.";
    finishRunButton();
    initPython();
  },8000);
  const inputs=($("stdin")?.value||"").split(/\r?\n/);
  pythonWorker.postMessage({type:"run",code:$("editor").value,inputs});
}

async function checkChallenge(){
  const x=lessons[current].challenge, mode=x.mode||"code";
  const out=$("challengeResult");
  if(mode==="mcq"){
    if(window.__challengeChoice==null){out.textContent="Choose an answer first.";return;}
    if(window.__challengeChoice===x.answer) handleChallengeResult({ok:true,output:x.options[x.answer]});
    else handleChallengeResult({ok:false,output:"Incorrect multiple-choice answer."});
    return;
  }
  if(mode==="predict"){
    const answer=($("challengeAnswer")?.value||"").trim();
    if(!answer){out.textContent="Type your predicted output first.";return;}
    if(answer.toLowerCase()===String(x.solution).trim().toLowerCase()) handleChallengeResult({ok:true,output:answer});
    else handleChallengeResult({ok:false,output:"Incorrect predicted output."});
    return;
  }
  const code=mode==="fill" ? (x.starter||"").replace("{{answer}}",($("challengeFillAnswer")?.value||"").trim()) : $("challengeCode").value;
  if(!code.trim() || (mode==="fill" && !($("challengeFillAnswer")?.value||"").trim())){out.textContent=mode==="fill"?"Write the missing line first, then check your answer.":"Write some Python first, then check your solution.";return;}
  if(!pythonReady){
    out.textContent="Loading Python…";
    await initPython();
    if(!pythonReady){out.textContent="Python is not ready. Press Retry Python engine.";return;}
  }
  out.textContent="Checking…";
  try{
    if(window.__challengeCheckResolve){out.textContent="A challenge check is already running.";return;}
    const result=await new Promise(resolve=>{
      window.__challengeCheckResolve=resolve;
      pythonWorker.postMessage({type:"check",code,validatorIndex:current});
      setTimeout(()=>{
        if(window.__challengeCheckResolve===resolve){window.__challengeCheckResolve=null;resolve({ok:false,output:"ERROR: Challenge check timed out."});}
      },8000);
    });
    handleChallengeResult(result);
  }catch(err){ handleChallengeResult({ok:false,output:"ERROR: "+String(err)}); }
}

function recordChallengeAttempt(result) {
  if (!currentCloudUser) return;
  const mode = lessons[current].challenge.mode || "code";
  const attempts = readEventList(CHALLENGE_ATTEMPTS_KEY);
  const isError = String(result?.output || "").startsWith("ERROR:");
  attempts.push({
    id:createEventId(), user_id:currentCloudUser?.id || null,
    lesson_id:String(current), challenge_id:"lesson-" + (current + 1) + "-" + mode,
    challenge_type:mode, outcome:isError ? "error" : (result?.ok ? "correct" : "incorrect"),
    passed_tests:isError ? null : (result?.ok ? 1 : 0), total_tests:isError ? null : 1,
    attempted_at:new Date().toISOString(), synced:false
  });
  writeEventList(CHALLENGE_ATTEMPTS_KEY, attempts.slice(-1000));
  queueCloudSync();
}
function calculateReviewInterval(rating, previousInterval=0) {
  const first = {1:1,2:2,3:4,4:7};
  if (!previousInterval || rating === 1) return first[rating];
  return Math.min(60, Math.max(first[rating], Math.round(previousInterval * ({1:1,2:1.5,3:2,4:2.5})[rating])));
}
function recordLessonReview(rating) {
  if (!currentCloudUser) { toast("Sign in to save your revision schedule."); return; }
  const value=Number(rating); if (![1,2,3,4].includes(value)) return;
  const reviews=readEventList(LESSON_REVIEWS_KEY);
  const previous=reviews.filter(item=>(currentCloudUser ? item.user_id===currentCloudUser.id : !item.user_id) && Number(item.lesson_id)===current).sort((a,b)=>new Date(b.reviewed_at)-new Date(a.reviewed_at))[0];
  const interval=calculateReviewInterval(value,Number(previous?.interval_days||0));
  const reviewedAt=new Date(), next=new Date(reviewedAt); next.setDate(next.getDate()+interval);
  reviews.push({id:createEventId(),user_id:currentCloudUser?.id||null,lesson_id:String(current),rating:value,interval_days:interval,reviewed_at:reviewedAt.toISOString(),next_review_at:next.toISOString(),created_at:reviewedAt.toISOString(),synced:false});
  writeEventList(LESSON_REVIEWS_KEY, reviews.slice(-500));
  queueCloudSync();
  const status=$("reviewStatus");
  if(status) status.textContent="Saving review to your account… Next review: "+next.toLocaleDateString()+" ("+interval+" day"+(interval===1?"":"s")+").";
}
function renderLessonReview() {
  const latest=readEventList(LESSON_REVIEWS_KEY).filter(item=>(currentCloudUser ? item.user_id===currentCloudUser.id : !item.user_id) && Number(item.lesson_id)===current).sort((a,b)=>new Date(b.reviewed_at)-new Date(a.reviewed_at))[0];
  const status=$("reviewStatus");
  if(status && latest) status.textContent="Last reviewed "+new Date(latest.reviewed_at).toLocaleDateString()+" · Next review "+new Date(latest.next_review_at).toLocaleDateString()+".";
  else if(status && !currentCloudUser) status.textContent="Sign in to save a revision schedule.";
}
function handleChallengeResult(result){
  recordChallengeAttempt(result);
  const out=$("challengeResult");
  if(result.ok){
    if(currentCloudUser){
      out.textContent="✓ Correct! +30 XP";
      if(!state.challenges.includes(current)){state.challenges.push(current);updateStreak();save();renderLessons();celebrate("Challenge conquered!","You solved "+lessons[current].challenge.title+". Ready for the next one?",30,"CHALLENGE COMPLETE")}
    } else {
      out.textContent="✓ Correct! Sign in to save this achievement and earn XP.";
      toast("Challenge solved! Sign in to save your result.","success");
    }
  }else{
    out.textContent=result.output.startsWith("ERROR:") ? result.output+"\n\nCheck your code and try again." : "Not quite yet.\n\nYour code ran, but it did not meet the challenge requirements.\nUse the hint if you need help, then try again.";
  }
}



function updateLogoTheme() {
  const isLight = document.body.classList.contains("light");
  const logoPath = isLight
    ? "assets/pylearn-logo-light.png"
    : "assets/pylearn-logo-dark.png";

  document.querySelectorAll(".logo img").forEach(img => {
    img.src = logoPath;
  });
}

function updateThemeToggle() {
  const button = $("theme");
  if (!button) return;
  const isLight = document.body.classList.contains("light");
  const sunIcon = button.querySelector(".theme-icon-sun");
  const moonIcon = button.querySelector(".theme-icon-moon");
  button.classList.toggle("is-light", isLight);
  const actionLabel = isLight ? "Switch to dark theme" : "Switch to light theme";
  button.setAttribute("aria-label", actionLabel);
  button.setAttribute("title", actionLabel);
}

$("theme").onclick = () => {
  document.body.classList.toggle("light");
  const isLight = document.body.classList.contains("light");
  uiStorage.setItem("pylearn_theme", isLight ? "light" : "dark");
  updateThemeToggle();
  updateLogoTheme();
};

const menuButton = $("menu");
const featureMenu = $("mainNav");
function closeFeatureMenu(){
  featureMenu.classList.remove("open");
  menuButton.setAttribute("aria-expanded","false");
  menuButton.setAttribute("aria-label","Open all PyLearn features");
}
menuButton.addEventListener("click",event=>{
  event.stopPropagation();
  const isOpen=featureMenu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded",String(isOpen));
  menuButton.setAttribute("aria-label",isOpen?"Close PyLearn navigation":"Open all PyLearn features");
});
featureMenu.addEventListener("click",event=>{
  if(event.target.closest("[data-menu-link]")) closeFeatureMenu();
});
document.addEventListener("click",event=>{
  if(!featureMenu.contains(event.target)&&!menuButton.contains(event.target)) closeFeatureMenu();
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape") closeFeatureMenu();
});

$("lessonSearch")?.addEventListener("input",searchLessons);
$("lessonNotes")?.addEventListener("input",handleNoteInput);
$("lessonNotes")?.addEventListener("change",event=>{if(event.target.matches("input[type=checkbox]")){if(event.target.checked)event.target.setAttribute("checked","");else event.target.removeAttribute("checked");handleNoteInput()}});
document.addEventListener("selectionchange",()=>{const box=$("lessonNotes"),sel=window.getSelection();if(box&&sel?.rangeCount&&sel.anchorNode&&box.contains(sel.anchorNode))window.__pylearnNoteRange=sel.getRangeAt(0).cloneRange()});
document.addEventListener("mousedown",event=>{if(event.target.closest(".note-toolbar-shell button"))event.preventDefault()});
document.addEventListener("click",event=>{if(!event.target.closest(".note-toolbar-shell"))closeNoteMenus()});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape"){closeNoteMenus();if(!$("noteLinkDialog")?.hidden)closeNoteLinkDialog()}
  const box=$("lessonNotes");
  if(box&&document.activeElement===box&&(event.ctrlKey||event.metaKey)){
    const key=event.key.toLowerCase(),commands={b:"bold",i:"italic",u:"underline",z:event.shiftKey?"redo":"undo",y:"redo"};
    if(commands[key]){event.preventDefault();formatLessonNote(commands[key])}
  }
});
const pythonEditor=$("editor");
if(pythonEditor){
  pythonEditor.addEventListener("keydown",event=>{
    if((event.ctrlKey||event.metaKey)&&event.key==="Enter"){
      event.preventDefault();
      runPython();
      return;
    }
    handlePythonEditorKeydown(event);
  });
  // Android virtual keyboards may emit beforeinput without a usable keydown Enter.
  // This is the fallback path for inserting a newline with smart indentation.
  pythonEditor.addEventListener("beforeinput",event=>{
    if(event.inputType==="insertLineBreak" || event.inputType==="insertParagraph"){
      event.preventDefault();
      insertPythonEditorNewline(pythonEditor);
    }
  });
  pythonEditor.addEventListener("paste",event=>{
    const pasted=event.clipboardData?.getData("text/plain");
    if(!pasted || !pasted.includes("\n")) return;
    const formatted=formatPastedPython(pasted);
    if(formatted===pasted) return;
    event.preventDefault();
    pythonEditor.setRangeText(formatted,pythonEditor.selectionStart,pythonEditor.selectionEnd,"end");
    updateEditorLineNumbers();
  });
  pythonEditor.addEventListener("input",updateEditorLineNumbers);
  pythonEditor.addEventListener("scroll",updateEditorLineNumbers,{passive:true});
  updateEditorLineNumbers();
}


if (uiStorage.getItem("pylearn_theme") === "light") {
  document.body.classList.add("light");
}

updateThemeToggle();
updateLogoTheme();
loadCosmeticPreference(null);
updateThemeToggle();

initializeAuth();

// Do not start/increase a streak just because the app was opened.
// updateStreak() is called only after a real learning action succeeds.
renderLesson(); renderLessons(); renderStudyTools(); renderLessonReview(); searchLessons();
