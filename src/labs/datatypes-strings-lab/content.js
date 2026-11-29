// Content for the Data Types & Strings Lab.
// First generated from datatypes-strings-lab/index.html by tools/extract-lab.mjs; edit this file directly from now on.
// Each activity is { kind, data }: kind picks the component in src/activities, data is its rounds or questions.

import { esc } from "../../lib/highlight.js";

export const meta = {
  "slug": "datatypes-strings-lab",
  "brand": "ICTPRG302 Data Types & Strings Lab",
  "title": "Data Types & Strings Lab",
  "key": "ictprg302-datatypes-progress",
  "chKey": "ictprg302-datatypes-challenges",
  "next": {
    "href": "../lists-lab/index.html",
    "label": "Next: Lists Lab →"
  },
  "psKeywords": []
};

export const topics = [
  {
    "id": "data-types",
    "label": "Data types",
    "eyebrow": "Topic 08",
    "title": "Letters and numbers",
    "lead": "Use numbers to calculate and strings for text. Python decides the type from the value you write, and quotes make all the difference.",
    "acts": [
      {
        "id": "d1",
        "tag": "Activity 1",
        "title": "What type is it?",
        "brief": "Integers are whole numbers, floats have a decimal point, and strings are text in quotes. Sort each value: watch out for numbers in quotes."
      },
      {
        "id": "d2",
        "tag": "Activity 2",
        "title": "Add or join?",
        "brief": "+ adds numbers but joins strings, and * repeats strings. Predict what each program prints, then run it. The Variables panel shows each value's type.",
        "roundLabel": "Program",
        "nextLabel": "Next program →"
      },
      {
        "id": "d8",
        "tag": "Activity 3",
        "title": "What type is the result?",
        "brief": "Each line works something out. Decide what type the answer is: int, float or str. Answer all of them correctly to finish."
      },
      {
        "id": "d3",
        "tag": "Activity 4",
        "title": "Type casting",
        "brief": "Each program needs one expression where the ??? is. Pick the one that meets the goal. Wrong choices run too, so you can see exactly what goes wrong.",
        "roundLabel": "Goal",
        "nextLabel": "Next goal →"
      },
      {
        "id": "d4",
        "tag": "Activity 5",
        "title": "Input is always a string",
        "brief": "input() always gives back text, even when you type a number. Run each program, type answers in the serial pane, and hit every target. Use the switch to remove the conversion and see what breaks.",
        "roundLabel": "Program"
      },
      {
        "id": "d5",
        "tag": "Activity 6",
        "title": "Assemble the program",
        "brief": "",
        "roundLabel": "Puzzle"
      },
      {
        "id": "d6",
        "tag": "Activity 7",
        "title": "Quick quiz: data types",
        "brief": "Numbers, strings and converting between them. Answer all of them correctly to finish."
      },
      {
        "id": "d7",
        "tag": "Activity 8",
        "title": "Spot the bug",
        "brief": "Each program mixes up its types somewhere. Click the line with the bug, then choose the fix.",
        "roundLabel": "Bug",
        "nextLabel": "Next bug →"
      }
    ],
    "real": {
      "key": "d",
      "title": "Data types challenges",
      "intro": "Class activity 8.6: create a program that takes input with input(), then works with what was typed."
    }
  },
  {
    "id": "strings",
    "label": "Strings",
    "eyebrow": "Topic 09",
    "title": "Strings",
    "lead": "A string is a sequence of characters. Python has built-in functions and methods to measure it, change its case and replace part of it.",
    "acts": [
      {
        "id": "s1",
        "tag": "Activity 1",
        "title": "String function explorer",
        "brief": "Type any text, choose a function and see the result straight away, with the Python that does it. Hit every target."
      },
      {
        "id": "s2",
        "tag": "Activity 2",
        "title": "Count the characters",
        "brief": "How many characters does len() count? Type your answer and check. Every character is then shown in its own box, and spaces are highlighted.",
        "roundLabel": "String",
        "nextLabel": "Next string →"
      },
      {
        "id": "s3",
        "tag": "Activity 3",
        "title": "Predict the output",
        "brief": "What does each string function give back? Predict, then run it and check the Variables panel.",
        "roundLabel": "Program",
        "nextLabel": "Next program →"
      },
      {
        "id": "s8",
        "tag": "Activity 4",
        "title": "Pick the expression",
        "brief": "Each program needs one expression where the ??? is. Pick the one that prints exactly the goal. Wrong choices run too, so you can see what they really do.",
        "roundLabel": "Goal",
        "nextLabel": "Next goal →"
      },
      {
        "id": "s4",
        "tag": "Activity 5",
        "title": "Strings and input",
        "brief": "Programs that use string functions on what the user types, starting with two from the slides. Hit every target, then use the switch to remove the function and see what breaks.",
        "roundLabel": "Program"
      },
      {
        "id": "s5",
        "tag": "Activity 6",
        "title": "Assemble the program",
        "brief": "",
        "roundLabel": "Puzzle"
      },
      {
        "id": "s6",
        "tag": "Activity 7",
        "title": "Quick quiz: strings",
        "brief": "len(), upper(), lower() and replace(). Answer all of them correctly to finish."
      },
      {
        "id": "s7",
        "tag": "Activity 8",
        "title": "Spot the bug",
        "brief": "Each program uses a string function wrongly. Click the line with the bug, then choose the fix.",
        "roundLabel": "Bug",
        "nextLabel": "Next bug →"
      }
    ],
    "real": {
      "key": "s",
      "title": "String challenges",
      "intro": "Practise the four string functions on a real micro:bit. Type answers in the serial pane under the simulator."
    }
  }
];

const TYPES = ["int", "float", "str"];

export const activities = {
  d1: { kind: "Quiz", data: [
    ["x = 7", 0, "A whole number with no quotes is an int."],
    ["x = 3.14", 1, "A number with a decimal point is a float."],
    ['x = "micro:bit"', 2, "Anything in quotes is a string."],
    ['x = "10"', 2, "It looks like a number, but the quotes make it text."],
    ["x = -5", 0, "Negative whole numbers are ints too."],
    ["x = 0.5", 1, "It has a decimal point, so it's a float."],
    ["x = '42'", 2, "Single quotes make a string just like double quotes."],
    ["x = 100.0", 1, "Even with .0 on the end, the decimal point makes it a float."],
    ['x = "3.14"', 2, "In quotes, so it's text, not a float."],
    ["x = -0.25", 1, "A negative number with a decimal is a float."],
    ["x = 0", 0, "Zero is a whole number: an int."],
    ['x = ""', 2, "Two quotes with nothing between them is an empty string."],
    ["x = 1000000", 0, "However big it is, a whole number with no quotes is an int."],
    ["x = \"-7\"", 2, "The minus sign is inside the quotes, so the whole thing is text."],
    ["x = \"True\"", 2, "In quotes it's just text, even though True is a Python word."]
  ].map(([code, a, why]) => ({ code, ask: "What type is x?", opts: TYPES, a, why })) },
  d2: { kind: "Predict", data: [
    { lines: ["a = 5", "b = 10", "result = a + b", "print(result)"], opts: ["15", "510", "An error"], a: 0, why: "Two ints: + adds them." },
    { lines: ['a = "5"', 'b = "10"', "result = a + b", "print(result)"], opts: ["15", "510", "An error"], a: 1, why: "Two strings: + joins them into \"510\". The quotes make all the difference." },
    { lines: ["a = 5", 'b = "10"', "result = a + b", "print(result)"], opts: ["15", "510", "An error"], a: 2, why: "Python won't add a number and a string. It stops with a TypeError." },
    { lines: ["a = 2.5", "b = 2.5", "result = a + b", "print(result)"], opts: ["5", "5.0", "2.52.5"], a: 1, why: "Adding floats gives a float, so it prints 5.0, not 5." },
    { lines: ['word = "ha"', "result = word * 3", "print(result)"], opts: ["hahaha", "ha3", "An error"], a: 0, why: "A string times a whole number repeats the string." },
    { lines: ["result = 7 / 2", "print(result)"], opts: ["3", "3.5", "3.0"], a: 1, why: "/ always gives a float, and 7 ÷ 2 is 3.5." },
    { lines: ['a = "3"', "result = a * 2", "print(result)"], opts: ["6", "33", "An error"], a: 1, why: "\"3\" is a string, so * 2 repeats it: \"33\"." },
    { lines: ["result = 10 / 2", "print(result)"], opts: ["5", "5.0", "An error"], a: 1, why: "Even when it divides exactly, / gives a float: 5.0." },
    { lines: ["a = \"Hi\"", "b = \"there\"", "result = a + \" \" + b", "print(result)"], opts: ["Hithere", "Hi there", "An error"], a: 1, why: "Three strings joined: the \" \" in the middle adds the space." },
    { lines: ["result = 3 * \"ab\"", "print(result)"], opts: ["3ab", "An error", "ababab"], a: 2, why: "A whole number times a string repeats the string, whichever way round." },
    { lines: ["x = 4", "y = 2.0", "result = x * y", "print(result)"], opts: ["8.0", "8", "An error"], a: 0, why: "An int times a float gives a float, so it prints 8.0." },
    { lines: ["result = 9 / 3", "print(result)"], opts: ["3", "3.0", "3.3"], a: 1, why: "/ always gives a float, even when it divides exactly." },
    { lines: ["result = \"5\" + \"5\" + \"5\"", "print(result)"], opts: ["15", "An error", "555"], a: 2, why: "They're all strings, so + joins them." },
    { lines: ["result = \"Score: \" + \"7\"", "print(result)"], opts: ["Score: 7", "Score: + 7", "An error"], a: 0, why: "\"7\" is already a string, so it can be joined straight on." },
    { lines: ["a = 10", "b = \"2\"", "result = a * b", "print(result)"], opts: ["20", "2222222222", "An error"], a: 1, why: "A number times a string repeats the string: 10 copies of \"2\"." }
  ] },
  d8: { kind: "Quiz", data: [
    { code: "x = 7 / 7", ask: "What type is x?", opts: TYPES, a: 1, why: "/ always gives a float, even when the answer is a whole number." },
    { code: "x = 3 * 4", ask: "What type is x?", opts: TYPES, a: 0, why: "An int times an int is an int." },
    { code: "x = \"3\" * 4", ask: "What type is x?", opts: TYPES, a: 2, why: "A string times a number repeats it: \"3333\" is still a string." },
    { code: "x = 2 + 0.5", ask: "What type is x?", opts: TYPES, a: 1, why: "Mixing an int and a float gives a float." },
    { code: "x = int(\"8\")", ask: "What type is x?", opts: TYPES, a: 0, why: "int() always gives an int." },
    { code: "x = str(8)", ask: "What type is x?", opts: TYPES, a: 2, why: "str() always gives a string." },
    { code: "x = float(8)", ask: "What type is x?", opts: TYPES, a: 1, why: "float() always gives a float: 8.0." },
    { code: "x = 10 - 2.0", ask: "What type is x?", opts: TYPES, a: 1, why: "One float in the sum makes the answer a float." },
    { code: "x = \"ab\" + \"cd\"", ask: "What type is x?", opts: TYPES, a: 2, why: "Joining two strings gives a string." },
    { code: "x = len(\"hello\")", ask: "What type is x?", opts: TYPES, a: 0, why: "len() counts, so it gives a whole number." },
    { code: "x = int(4.9)", ask: "What type is x?", opts: TYPES, a: 0, why: "int() cuts off the decimal and gives an int." },
    { code: "x = 5 * 1.0", ask: "What type is x?", opts: TYPES, a: 1, why: "Multiplying by a float gives a float: 5.0." },
    { code: "x = input(\"Age: \")", ask: "What type is x?", opts: TYPES, a: 2, why: "input() always gives a string, even if you type a number." },
    { code: "x = \"4\" + \"2\"", ask: "What type is x?", opts: TYPES, a: 2, why: "Two strings joined: \"42\" is text." },
    { code: "x = int(\"4\") + int(\"2\")", ask: "What type is x?", opts: TYPES, a: 0, why: "Both are converted to ints first, so the total is an int." }
  ] },
  d3: { kind: "CastPicker", data: [
    { setup: ['age_str = "12"'], goal: "Print <strong>13</strong>: next year's age.", opts: ["int(age_str) + 1", "age_str + 1", 'age_str + "1"'], a: 0,
      hints: [null, "age_str is text, and you can't add the number 1 to text.", "That joins two pieces of text: \"121\"."], why: "int() turns the text \"12\" into the number 12, so you can do maths with it." },
    { setup: ["score = 10"], goal: "Print <strong>Your score is 10</strong>.", opts: ['"Your score is " + score', '"Your score is " + str(score)', '"Your score is " + int(score)'], a: 1,
      hints: ["score is a number, so it can't be joined to text.", null, "score is already an int. You need it as text."], why: "str() turns the number into text so it can be joined to the message." },
    { setup: ['price = "2.50"'], goal: "Print <strong>5.0</strong>: double the price.", opts: ["price * 2", "float(price) * 2", "int(price) * 2"], a: 1,
      hints: ["price is text, so * 2 repeats it.", null, "int() can't convert text with a decimal point. It's a ValueError."], why: "float() converts text with a decimal point into a float." },
    { setup: ['a = "4"', 'b = "6"'], goal: "Print <strong>10</strong>.", opts: ["a + b", "int(a) + int(b)", "int(a + b)"], a: 1,
      hints: ["Two strings join: \"46\".", null, "a + b joins first to make \"46\", then int() turns that into 46."], why: "Convert each one to a number first, then add." },
    { setup: ["temp = 21.7"], goal: "Print <strong>21</strong>: the whole number part.", opts: ["int(temp)", "str(temp)", "float(temp)"], a: 0,
      hints: [null, "str() keeps the decimal: \"21.7\".", "It's already a float, so nothing changes."], why: "int() on a float cuts off everything after the decimal point. It doesn't round." },
    { setup: ["lives = 3"], goal: "Print <strong>3 lives left</strong>.", opts: ['str(lives) + " lives left"', 'lives + " lives left"', '"lives" + " lives left"'], a: 0,
      hints: [null, "lives is a number: you can't add text to it.", "\"lives\" in quotes is the word lives, not the variable."], why: "str(lives) gives \"3\", which can be joined to the rest of the message." },
    { setup: ["n = \"7\""], goal: "Print <strong>14</strong>.", opts: ["n * 2", "int(n) * 2", "n + n"], a: 1, hints: ["n is text, so * 2 repeats it: \"77\".", null, "Joining two strings gives \"77\" as well."], why: "int() turns \"7\" into the number 7, so * 2 doubles it." },
    { setup: ["total = 45"], goal: "Print <strong>Total: 45</strong>.", opts: ["\"Total: \" + total", "\"Total: \" + str(total)", "\"Total: \" + \"total\""], a: 1, hints: ["total is a number, so it can't be joined to text.", null, "\"total\" in quotes is the word total, not the variable."], why: "str() turns the number into text so it can be joined." },
    { setup: ["h = \"1.5\""], goal: "Print <strong>3.0</strong>.", opts: ["float(h) * 2", "h * 2", "int(h) * 2"], a: 0, hints: [null, "h is text, so * 2 repeats it: \"1.51.5\".", "int() can't convert text with a decimal point."], why: "float() converts \"1.5\" into the number 1.5." },
    { setup: ["text = \"100\""], goal: "Print <strong>101</strong>.", opts: ["text + \"1\"", "int(text) + 1", "float(text) + 1"], a: 1, hints: ["That joins the text: \"1001\".", null, "float() gives 101.0, with a decimal point."], why: "int() gives a whole number, so the answer has no .0." },
    { setup: ["count = 5"], goal: "Print <strong>5.0</strong>.", opts: ["float(count)", "str(count)", "int(count)"], a: 0, hints: [null, "str() gives the text \"5\".", "count is already an int."], why: "float() turns a whole number into a float, so it gains .0." },
    { setup: ["a = \"3\"", "b = \"2\""], goal: "Print <strong>32</strong>.", opts: ["a + b", "int(a) + int(b)", "a * b"], a: 0, hints: [null, "That adds the numbers: 5.", "You can't multiply two strings together."], why: "Two strings joined give \"32\". Sometimes joining is exactly what you want." },
    { setup: ["mark = 8.0"], goal: "Print <strong>8</strong>.", opts: ["int(mark)", "str(mark)", "mark"], a: 0, hints: [null, "str() keeps the decimal: \"8.0\".", "mark is a float, so it prints 8.0."], why: "int() drops the .0." },
    { setup: ["age = 15"], goal: "Print <strong>I am 15</strong>.", opts: ["\"I am \" + str(age)", "\"I am\" + str(age)", "\"I am \" + age"], a: 0, hints: [null, "There's no space after am: \"I am15\".", "age is a number: convert it with str() first."], why: "str() converts the number, and the space is inside \"I am \"." },
    { setup: ["cm = \"180\""], goal: "Print <strong>1.8</strong>: the height in metres.", opts: ["float(cm) / 100", "cm / 100", "int(cm) / 1000"], a: 0, hints: [null, "cm is text, so you can't divide it.", "Divide by 100, not 1000: that gives 0.18."], why: "Convert the text to a number first, then divide by 100." }
  ] },
  d4: { kind: "InputLab", data: [
    { toggle: "Remove <code>int()</code>",
      lines: ['age_str = input("Enter your age: ")', "age = int(age_str)", "print(age + 1)"],
      off: ['age_str = input("Enter your age: ")', "age = age_str", "print(age + 1)"],
      targets: [["Type 12 and get 13", o => !o.off && o.typed.trim() === "12" && o.out === "13"],
        ["Type a decimal, like 12.5", o => !o.off && o.error === "ValueError" && /^\s*-?\d+\.\d+\s*$/.test(o.typed)],
        ["Type a word instead of a number", o => o.error === "ValueError" && /[a-z]/i.test(o.typed)],
        ["Remove int() and see what goes wrong", o => o.off && o.error === "TypeError"]],
      explain: o => o.error === "TypeError" ? "input() always gives back text. Without int(), Python is asked to add the number 1 to text, which is a TypeError."
        : o.error === "ValueError" ? "int() can only convert text that looks like a whole number. Decimals and words can't be converted."
        : o.out ? `int() turned the text "${esc(o.typed)}" into a number, so + 1 worked.` : "" },
    { toggle: "Remove <code>float()</code>",
      lines: ['number = float(input("Number: "))', "print(number * 2)"],
      off: ['number = input("Number: ")', "print(number * 2)"],
      targets: [["Double 2.5", o => !o.off && o.out === "5.0"],
        ["Double a whole number like 4. Why the .0?", o => !o.off && /^\s*-?\d+\s*$/.test(o.typed) && /^-?\d+\.0$/.test(o.out || "")],
        ["Type a word", o => !o.off && o.error === "ValueError"],
        ["Remove float() and type 4", o => o.off && o.out === "44"]],
      explain: o => o.off && o.out ? `Without float(), number is the text "${esc(o.typed)}", and text * 2 repeats it: "${esc(o.out)}".`
        : o.error === "ValueError" ? "float() converts whole numbers and decimals, but not words."
        : o.out ? `float() always gives a decimal number, so the answer is ${esc(o.out)}.` : "" },
    { toggle: "Remove <code>int()</code>", lines: ["num = int(input(\"Number: \"))", "print(num * 10)"], off: ["num = input(\"Number: \")", "print(num * 10)"], targets: [["Type 3 and get 30", o => !o.off && o.typed.trim() === "3" && o.out === "30"], ["Type a negative number", o => !o.off && /^\s*-\d+\s*$/.test(o.typed) && !o.error], ["Type 0", o => !o.off && o.typed.trim() === "0" && o.out === "0"], ["Remove int() and type 3", o => o.off && o.typed.trim() === "3" && o.out === "3333333333"]], explain: o => o.off && o.out ? `Without int(), num is the text "${esc(o.typed)}", and text * 10 repeats it ten times.` : o.error === "ValueError" ? "int() can only convert whole numbers." : o.out ? `int() turned "${esc(o.typed)}" into a number, so * 10 multiplied it.` : "" },
    { toggle: "Remove <code>str()</code>", lines: ["price = float(input(\"Price: \"))", "print(\"Total: \" + str(price * 2))"], off: ["price = float(input(\"Price: \"))", "print(\"Total: \" + price * 2)"], targets: [["Type 1.5 and get Total: 3.0", o => !o.off && o.out === "Total: 3.0"], ["Type a whole number, like 4. Why the .0?", o => !o.off && /^\s*\d+\s*$/.test(o.typed) && /^Total: \d+\.0$/.test(o.out || "")], ["Remove str() and see the error", o => o.off && o.error === "TypeError"]], explain: o => o.error === "TypeError" ? "price * 2 is a number. Joining it to text needs str() first." : o.error === "ValueError" ? "float() converts numbers, not words." : o.out ? `float() makes a decimal number, and str() turns the answer back into text: ${esc(o.out)}.` : "" }
  ] },
  d5: { kind: "Parsons", data: [
    { task: "Ask for the user's age and print how old they'll be next year.",
      sol: ['age_str = input("Enter your age: ")', "age = int(age_str)", "print(age + 1)"],
      traps: { "print(age_str + 1)": "age_str is still text. Adding 1 to text is a TypeError.", "age = str(age_str)": "str() keeps it as text. You need int() to do maths." } },
    { task: "Scroll the message \"Your score is 10\".",
      sol: ["score = 10", 'message = "Your score is " + str(score)', "display.scroll(message)"],
      traps: { 'message = "Your score is " + score': "score is a number. Joining it to text without str() is a TypeError.", 'display.scroll("message")': "The quotes make it the word message, not the variable." },
      out: ["Your score is 10"] },
    { task: "Full name: ask for a first and last name and print them with a space between.",
      sol: ['first = input("First name: ")', 'last = input("Last name: ")', 'full = first + " " + last', "print(full)"],
      traps: { "full = first + last": "Without the \" \" in the middle, you'd get SamLee.", "full = int(first) + int(last)": "Names aren't numbers. int() would give a ValueError." } },
    { task: "Ask for a number and print double it.", sol: ["n = int(input(\"Number: \"))", "print(n * 2)"], traps: { "n = input(\"Number: \")": "Without int(), n * 2 would repeat the text.", "print(\"n\" * 2)": "\"n\" in quotes is the letter n, not the variable." } },
    { task: "Scroll the temperature with a label: Temp: 21.", sol: ["temp = 21", "label = \"Temp: \" + str(temp)", "display.scroll(label)"], traps: { "label = \"Temp: \" + temp": "temp is a number. Join it with str().", "display.scroll(\"label\")": "The quotes make it the word label, not the variable." }, out: ["Temp: 21"] },
    { task: "Ask for two whole numbers and print their total.", sol: ["a = int(input(\"First: \"))", "b = int(input(\"Second: \"))", "print(a + b)"], traps: { "a = input(\"First: \")": "Without int(), a + b would join the text.", "print(a + \" + \" + b)": "a and b are numbers, so they can't be joined to text." } },
    { task: "Turn the text \"3.5\" into a number and double it (7.0).", sol: ["text = \"3.5\"", "number = float(text)", "print(number * 2)"], traps: { "number = int(text)": "int() can't convert text with a decimal point.", "print(text * 2)": "text is still a string, so * 2 repeats it." } },
    { task: "Print the type of 7.5.", sol: ["x = 7.5", "print(type(x))"], traps: { "print(type(\"x\"))": "\"x\" in quotes is a string, so you'd get <class 'str'>.", "print(x.type())": "type() is a function: the value goes inside the brackets." } },
    { task: "Store 10 as text, convert it to a number and add 5 (15).", sol: ["text = \"10\"", "number = int(text)", "print(number + 5)"], traps: { "print(text + 5)": "text is still a string, so + 5 is a TypeError.", "number = str(text)": "str() keeps it as text." } },
    { task: "Scroll how many lives are left: Lives: 3.", sol: ["lives = 3", "display.scroll(\"Lives: \" + str(lives))"], traps: { "display.scroll(\"Lives: \" + lives)": "lives is a number. Convert it with str() before joining.", "display.scroll(\"Lives: \" + \"lives\")": "\"lives\" in quotes is the word, not the number." }, out: ["Lives: 3"] },
    { task: "Ask for a whole number of minutes and print it in seconds.", sol: ["minutes = int(input(\"Minutes: \"))", "seconds = minutes * 60", "print(seconds)"], traps: { "seconds = minutes + 60": "To change minutes into seconds, multiply by 60.", "minutes = input(\"Minutes: \")": "Without int(), minutes * 60 would repeat the text 60 times." } },
    { task: "Cut the decimal off 9.7 and print 9.", sol: ["value = 9.7", "whole = int(value)", "print(whole)"], traps: { "whole = float(value)": "float() keeps the decimal.", "whole = round(value)": "round() would give 10. int() cuts the decimal off." } },
    { task: "Print the average of 7 and 8 (7.5).", sol: ["total = 7 + 8", "average = total / 2", "print(average)"], traps: { "average = 7 + 8 / 2": "Without brackets, 8 / 2 happens first: 11.0.", "average = str(total) / 2": "You can't divide text." } },
    { task: "Draw a line of 10 dashes.", sol: ["line = \"-\" * 10", "print(line)"], traps: { "line = \"-\" + 10": "You can't add a number to text. * repeats it.", "line = \"-10\"": "That's just the text -10." } },
    { task: "Ask for a height in centimetres (it may have a decimal) and print it in metres.", sol: ["cm = float(input(\"Height in cm: \"))", "metres = cm / 100", "print(metres)"], traps: { "cm = int(input(\"Height in cm: \"))": "int() can't convert a decimal like 172.5.", "metres = cm * 100": "Divide by 100 to get metres." } }
  ], extra: [["from microbit import *"], "Check the order: you have to get a value (input or =) before you can use it."] },
  d6: { kind: "Quiz", data: [
    { code: 'num3 = "5"\nnum4 = "10"\nprint(num3 + num4)', ask: "What does this print?", opts: ["15", "510", "An error"], a: 1, why: "They're strings, so + joins them into \"510\"." },
    { code: "", ask: "Which of these is a float?", opts: ["3", '"3.14"', "3.14"], a: 2, why: "3.14 is a number with a decimal. \"3.14\" in quotes is a string." },
    { code: 'print(5 + "10")', ask: "What happens?", opts: ["15", '"510"', "An error: you can't add a number and a string"], a: 2, why: "Python won't add different types together." },
    { code: "", ask: 'Which function turns the string "12" into the number 12?', opts: ["int()", "str()", "len()"], a: 0, why: "int() converts a string to an integer." },
    { code: 'print(len("Hello, World!"))', ask: "What does this print?", opts: ["12", "13", "11"], a: 1, why: "Count every character, including the comma, space and exclamation mark: 13." },
    { code: "print(7 / 2)", ask: "What does this print?", opts: ["3", "3.5", "3.0"], a: 1, why: "/ gives a float, and 7 ÷ 2 is 3.5." },
    { code: 'x = "42"', ask: "What type is x?", opts: ["int", "str", "float"], a: 1, why: "The quotes make it a string, even though it looks like a number." },
    { code: "print(int(9.9))", ask: "What does this print?", opts: ["10", "9", "9.9"], a: 1, why: "int() cuts off the decimal part. It doesn't round." },
    { code: "print(int(\"7\") + 3)", ask: "What does this print?", opts: ["73", "10", "An error"], a: 1, why: "int(\"7\") is the number 7, so + 3 adds." },
    { code: "", ask: "Which of these is a string?", opts: ["42", "4.2", "\"42\""], a: 2, why: "Quotes make it a string." },
    { code: "print(type(3.0))", ask: "What does this print?", opts: ["<class 'int'>", "<class 'float'>", "<class 'str'>"], a: 1, why: "3.0 has a decimal point, so it's a float." },
    { code: "print(float(\"4\"))", ask: "What does this print?", opts: ["4", "4.0", "An error"], a: 1, why: "float() always gives a decimal number." },
    { code: "", ask: "What does str(25) give?", opts: ["The text \"25\"", "The number 25", "25.0"], a: 0, why: "str() turns a value into text." },
    { code: "print(int(\"3.7\"))", ask: "What happens?", opts: ["It prints 3", "It prints 4", "An error"], a: 2, why: "int() can't convert text with a decimal point. Use float() first." },
    { code: "x = 5\nx = str(x)\nprint(x + \"5\")", ask: "What does this print?", opts: ["10", "55", "An error"], a: 1, why: "After str(), x is the text \"5\", so + joins." }
  ] },
  d7: { kind: "BugHunt", data: [
    { goal: "Add 5 and 10 and print 15.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 5, in <module>\nTypeError: unsupported types for __add__: 'int', 'str'",
      lines: ["from microbit import *", "", "num1 = 5", 'num2 = "10"', "result = num1 + num2", "print(result)"],
      bug: 'num2 = "10"', fixes: ["num2 = 10", 'num2 = "ten"', "num2 = str(10)"], why: "The quotes made num2 a string. Without them it's the number 10.", out: [] },
    { goal: "Ask for an age and print next year's age.", symptom: "Enter your age: 12\nTraceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: can't convert 'int' object to str implicitly",
      lines: ["from microbit import *", "", 'age = input("Enter your age: ")', "print(age + 1)"],
      bug: 'age = input("Enter your age: ")', fixes: ['age = int(input("Enter your age: "))', 'age = str(input("Enter your age: "))', 'age = input(int("Enter your age: "))'],
      why: "input() gives back text. int() converts it so you can add 1. The error shows on line 4, but the cause is line 3.", out: [] },
    { goal: 'Scroll "Score: 10".', symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: can't convert 'int' object to str implicitly",
      lines: ["from microbit import *", "", "score = 10", 'display.scroll("Score: " + score)'],
      bug: 'display.scroll("Score: " + score)', fixes: ['display.scroll("Score: " + str(score))', 'display.scroll("Score: " + int(score))', 'display.scroll("Score: " - score)'], why: "Convert the number to text with str() before joining.", out: ["Score: 10"] },
    { goal: "Add the numbers in a and b and print 10.", symptom: "Prints 46",
      lines: ["from microbit import *", "", 'a = "4"', 'b = "6"', "print(a + b)"],
      bug: "print(a + b)", fixes: ["print(int(a) + int(b))", "print(int(a + b))", "print(str(a) + str(b))"], why: "Convert each string to a number first. int(a + b) joins first, then converts \"46\".", out: [] },
    { goal: "Double the price \"2.50\" and print 5.0.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nValueError: invalid syntax for integer with base 10: '2.50'",
      lines: ["from microbit import *", "", 'price = "2.50"', "total = int(price) * 2", "print(total)"],
      bug: "total = int(price) * 2", fixes: ["total = float(price) * 2", "total = price * 2", "total = str(price) * 2"], why: "int() only works on whole numbers. float() handles the decimal point.", out: [] },
    { goal: "Start with 3 lives and take one away.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: unsupported types for __sub__: 'str', 'int'",
      lines: ["from microbit import *", "", 'lives = "3"', "lives = lives - 1", "display.scroll(lives)"],
      bug: 'lives = "3"', fixes: ["lives = 3", 'lives = "three"', "lives = str(3)"], why: "lives needs to be a number to do maths with it, so no quotes.", out: ["2"] },
    { goal: 'Scroll "Temp: 21.7".', symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: can't convert 'float' object to str implicitly",
      lines: ["from microbit import *", "", "temp = 21.7", 'display.scroll("Temp: " + temp)'],
      bug: 'display.scroll("Temp: " + temp)', fixes: ['display.scroll("Temp: " + str(temp))', 'display.scroll("Temp: " + int(temp))', 'display.scroll("Temp: " + "temp")'], why: "A float has to be turned into text too.", out: ["Temp: 21.7"] },
    { goal: "Scroll how many whole times 2 goes into 9 (4).", symptom: "Scrolls 4.5",
      lines: ["from microbit import *", "", "half = 9 / 2", "display.scroll(half)"],
      bug: "display.scroll(half)", fixes: ["display.scroll(int(half))", "display.scroll(str(half))", "display.scroll(float(half))"], why: "/ gives a float (4.5). int() cuts off the .5.", out: ["4"] },
    { goal: "Add the two prices and print 3.5.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 5, in <module>\nTypeError: unsupported types for __add__: 'float', 'str'", lines: ["from microbit import *", "", "a = \"1.5\"", "b = \"2\"", "print(float(a) + b)"], bug: "print(float(a) + b)", fixes: ["print(float(a) + float(b))", "print(a + b)", "print(float(a + b))"], why: "Both prices need converting. float(a + b) joins them first: 1.52.", out: [] },
    { goal: "Ask for a number and print it times 3.", symptom: "Number: 4\nPrints 444", lines: ["from microbit import *", "", "n = input(\"Number: \")", "print(n * 3)"], bug: "n = input(\"Number: \")", fixes: ["n = int(input(\"Number: \"))", "n = str(input(\"Number: \"))", "n = input(int(\"Number: \"))"], why: "input() gives text, and text * 3 repeats it. int() makes it a number.", out: [] },
    { goal: "Double 2.5 and print 5.0.", symptom: "Prints 2.52.5", lines: ["from microbit import *", "", "x = \"2.5\"", "print(x * 2)"], bug: "x = \"2.5\"", fixes: ["x = 2.5", "x = '2.5'", "x = int(2.5)"], why: "The quotes make x text. Without them it's the float 2.5.", out: [] },
    { goal: "Convert the text \"12\" and add 8 (20).", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: can't convert 'int' object to str implicitly", lines: ["from microbit import *", "", "text = \"12\"", "total = text + 8", "print(total)"], bug: "total = text + 8", fixes: ["total = int(text) + 8", "total = text + \"8\"", "total = str(text) + 8"], why: "Convert the text to a number before adding.", out: [] },
    { goal: "Print 7.0 as a whole number (7).", symptom: "Prints 7.0", lines: ["from microbit import *", "", "value = 7.0", "print(float(value))"], bug: "print(float(value))", fixes: ["print(int(value))", "print(str(value))", "print(value * 1)"], why: "int() drops the .0. float() and str() both keep it.", out: [] },
    { goal: "Add the two scores and print 15.", symptom: "Prints 105", lines: ["from microbit import *", "", "first = 10", "second = \"5\"", "total = str(first) + second", "print(total)"], bug: "total = str(first) + second", fixes: ["total = first + int(second)", "total = first + second", "total = int(str(first) + second)"], why: "Turning first into text joins them. Turn second into a number instead.", out: [] },
    { goal: "Ask for a height that may have a decimal, and print it.", symptom: "Height: 1.75\nTraceback (most recent call last):\n  File \"main.py\", line 3, in <module>\nValueError: invalid syntax for integer with base 10: '1.75'", lines: ["from microbit import *", "", "h = int(input(\"Height: \"))", "print(h)"], bug: "h = int(input(\"Height: \"))", fixes: ["h = float(input(\"Height: \"))", "h = int(float(\"Height: \"))", "h = str(int(input(\"Height: \")))"], why: "int() can't convert 1.75. float() can.", out: [] }
  ] },
  s1: { kind: "StringExplorer", data: [
    ["Find the length of Hello, World!", st => st.fn === "len" && st.text === "Hello, World!", "13: the comma, the space and the ! all count."],
    ["Make some text ALL CAPITALS", st => st.fn === "upper" && /[a-z]/.test(st.text), "upper() changes every lowercase letter. Numbers and symbols stay the same."],
    ["Lowercase some text that has capitals", st => st.fn === "lower" && /[A-Z]/.test(st.text), "lower() is handy for comparing: \"YES\".lower() is \"yes\"."],
    ["Turn Hello, World! into Hello, micro:bit!", st => st.fn === "replace" && st.result === "Hello, micro:bit!" && st.text === "Hello, World!", "Old first, then new: replace(\"World\", \"micro:bit\")."],
    ["Replace a word that isn't in the text", st => st.fn === "replace" && st.old !== "" && !st.text.includes(st.old), "Nothing changes and there's no error. replace() just finds nothing to swap."],
    ["Replace a letter that appears more than once", st => st.fn === "replace" && st.old.length === 1 && st.text.split(st.old).length > 2, "replace() swaps every match, not just the first one."],
    ["Find the length of an empty string", st => st.fn === "len" && st.text === "", "An empty string has 0 characters."],
    ["Find the length of micro:bit", st => st.fn === "len" && st.text === "micro:bit", "9: the colon counts."],
    ["Make Hello, World! all lowercase", st => st.fn === "lower" && st.text === "Hello, World!", "hello, world!: the comma and ! don't change."],
    ["Uppercase some text that has a digit in it", st => st.fn === "upper" && /\d/.test(st.text) && /[a-z]/.test(st.text), "Digits have no capitals, so they stay the same."],
    ["Replace a word with nothing (leave new empty)", st => st.fn === "replace" && st.old !== "" && st.nw === "" && st.text.includes(st.old), "Replacing with \"\" deletes every match."],
    ["Replace every space with a dash", st => st.fn === "replace" && st.old === " " && st.nw === "-" && st.text.includes(" "), "Spaces are characters too, so replace() can swap them."],
    ["Find some text with exactly 5 characters", st => st.fn === "len" && st.result === "5", "Any 5 characters will do: letters, digits, spaces or symbols."],
    ["Use upper() on text that's already in capitals", st => st.fn === "upper" && /[A-Z]/.test(st.text) && st.text === st.text.toUpperCase(), "Nothing changes, and there's no error."],
    ["Swap cat for CAT in some text", st => st.fn === "replace" && st.old === "cat" && st.nw === "CAT" && st.text.includes("cat"), "replace() matches capitals exactly: \"Cat\" wouldn't be swapped."]
  ] },
  s2: { kind: "LenCounter", data: [
    { s: "micro:bit", why: "m-i-c-r-o-:-b-i-t: the colon counts." },
    { s: "Hello, World!", why: "The comma, the space and the ! are all characters." },
    { s: "  hi  ", why: "Spaces count, even at the start and end." },
    { s: "ICT 302", why: "The space in the middle counts, and so does each digit." },
    { s: "can't", why: "The apostrophe is a character too." },
    { s: "A", why: "One character." },
    { s: "", why: "Nothing between the quotes: an empty string." },
    { s: "123", why: "These are characters in a string, not the number 123." },
    { s: "Python", why: "6 letters." },
    { s: "hi there", why: "8: the space in the middle counts." },
    { s: "3.14", why: "4: the decimal point is a character." },
    { s: "!!!", why: "3: punctuation counts." },
    { s: "A B C", why: "5: three letters and two spaces." },
    { s: "2026", why: "4: a year in quotes is just four characters." },
    { s: "x = 5", why: "5: x, a space, =, a space and 5." }
  ] },
  s3: { kind: "Predict", data: [
    { lines: ['text = "Hello, World!"', "print(text.upper())"], opts: ["HELLO, WORLD!", "hello, world!", "Hello, World!"], a: 0, why: "upper() converts every letter to uppercase." },
    { lines: ['text = "Hello, World!"', "print(text.lower())"], opts: ["HELLO, WORLD!", "hello, world!", "Hello, world!"], a: 1, why: "lower() converts every letter to lowercase." },
    { lines: ['text = "I like cats"', 'print(text.replace("cats", "dogs"))'], opts: ["I like cats", "dogs", "I like dogs"], a: 2, why: "replace swaps \"cats\" for \"dogs\"." },
    { lines: ['word = "banana"', 'print(word.replace("a", "o"))'], opts: ["bonana", "bonono", "banana"], a: 1, why: "replace() swaps every match, so all three a's become o's." },
    { lines: ['name = "sam"', 'print(name.upper() + "!")'], opts: ["sam!", "SAM!", "Sam!"], a: 1, why: "upper() runs first, then + joins the !" },
    { lines: ['text = "Hello"', "text.upper()", "print(text)"], opts: ["HELLO", "Hello", "hello"], a: 1, why: "upper() gives back a new string but doesn't change text. You'd need text = text.upper()." },
    { lines: ['msg = "Hi"', "print(len(msg * 3))"], opts: ["2", "3", "6"], a: 2, why: "msg * 3 is \"HiHiHi\", which has 6 characters." },
    { lines: ['answer = "YES"', 'print(answer.lower() == "yes")'], opts: ["True", "False", "yes"], a: 0, why: "\"YES\".lower() is \"yes\", so the comparison is True." },
    { lines: ["text = \"Good Morning\"", "print(text.lower())"], opts: ["GOOD MORNING", "Good morning", "good morning"], a: 2, why: "lower() changes every capital to a small letter." },
    { lines: ["word = \"hello\"", "print(word.upper() + word)"], opts: ["HELLOhello", "HELLO hello", "hellohello"], a: 0, why: "upper() gives a new string. word itself is still lowercase." },
    { lines: ["s = \"a-b-c\"", "print(s.replace(\"-\", \"\"))"], opts: ["a b c", "abc", "a-b-c"], a: 1, why: "Replacing with \"\" deletes every dash." },
    { lines: ["text = \"cat\"", "print(text.replace(\"c\", \"b\").upper())"], opts: ["bat", "CAT", "BAT"], a: 2, why: "replace() runs first and gives \"bat\", then upper() makes it BAT." },
    { lines: ["name = \"Ana\"", "print(len(name) * 2)"], opts: ["6", "AnaAna", "An error"], a: 0, why: "len(name) is 3, a number, so * 2 doubles it." },
    { lines: ["msg = \"Hi\"", "msg = msg + \"!\"", "print(msg * 2)"], opts: ["Hi!2", "Hi!Hi!", "Hi!!"], a: 1, why: "msg is \"Hi!\" before it's repeated." },
    { lines: ["text = \"Yes\"", "print(text.upper() == \"YES\")"], opts: ["False", "YES", "True"], a: 2, why: "\"Yes\".upper() is \"YES\", so the comparison is True." }
  ] },
  s8: { kind: "CastPicker", data: [
    { setup: ["name = \"sam\""], goal: "Print <strong>SAM</strong>.", opts: ["name.upper()", "upper(name)", "name.lower()"], a: 0, hints: [null, "upper() is a method: it goes after a dot.", "lower() gives small letters."], why: "name.upper() gives a new string in capitals." },
    { setup: ["word = \"Python\""], goal: "Print <strong>6</strong>.", opts: ["word.len()", "len(word)", "len(\"word\")"], a: 1, hints: ["len() is a function, not a method.", null, "\"word\" in quotes is the 4-letter word word."], why: "len(word) counts the characters in the variable." },
    { setup: ["text = \"I like tea\""], goal: "Print <strong>I like coffee</strong>.", opts: ["text.replace(\"coffee\", \"tea\")", "text + \"coffee\"", "text.replace(\"tea\", \"coffee\")"], a: 2, hints: ["Old first, then new.", "That adds coffee on the end: I like teacoffee.", null], why: "replace(old, new) swaps tea for coffee." },
    { setup: ["a = \"Hi\"", "b = \"there\""], goal: "Print <strong>Hi there</strong>.", opts: ["a + \" \" + b", "a + b", "a + \"_\" + b"], a: 0, hints: [null, "Without a space you get Hithere.", "That puts an underscore in the middle."], why: "+ joins exactly what you give it, so the space has to be added." },
    { setup: ["shout = \"STOP\""], goal: "Print <strong>stop</strong>.", opts: ["shout.upper()", "shout.lower()", "lower(shout)"], a: 1, hints: ["It's already in capitals.", null, "lower() is a method: shout.lower()."], why: "lower() makes every letter small." },
    { setup: ["dash = \"-\""], goal: "Print <strong>-----</strong> (5 dashes).", opts: ["dash + 5", "5 + dash", "dash * 5"], a: 2, hints: ["You can't add a number to text.", "You can't add text to a number either.", null], why: "* repeats a string." },
    { setup: ["msg = \"Hello\""], goal: "Print <strong>HELLO!</strong>.", opts: ["msg.upper() + \"!\"", "msg + \"!\".upper()", "msg.upper + \"!\""], a: 0, hints: [null, "Only the ! is made uppercase: Hello!", "upper needs brackets to run: upper()."], why: "upper() runs on msg first, then the ! is joined on." },
    { setup: ["text = \"a,b,c\""], goal: "Print <strong>a b c</strong>.", opts: ["text.replace(\" \", \",\")", "text.replace(\",\", \" \")", "text.replace(\",\", \"\")"], a: 1, hints: ["There are no spaces to replace yet.", null, "Replacing with \"\" removes the commas without adding spaces: abc."], why: "Every comma is swapped for a space." },
    { setup: ["name = \"Ana\""], goal: "Print <strong>Ana has 3 letters</strong>.", opts: ["name + \" has \" + len(name) + \" letters\"", "name + \" has len(name) letters\"", "name + \" has \" + str(len(name)) + \" letters\""], a: 2, hints: ["len() gives a number: convert it with str().", "Inside quotes, len(name) is just text.", null], why: "len() counts, str() turns the count into text, and + joins it all." },
    { setup: ["word = \"LeVeL\""], goal: "Print <strong>level</strong>.", opts: ["word.lower()", "word.upper()", "word.replace(\"L\", \"l\")"], a: 0, hints: [null, "That gives LEVEL.", "Only the L's change: leVel."], why: "lower() changes every capital at once." },
    { setup: ["code = \"abc\""], goal: "Print <strong>ABCABC</strong>.", opts: ["code * 2", "code.upper() * 2", "code.upper() + 2"], a: 1, hints: ["That repeats it, but in small letters.", null, "You can't add a number to text."], why: "upper() first, then * 2 repeats it." },
    { setup: ["answer = \"YeS\""], goal: "Print <strong>True</strong>.", opts: ["answer == \"yes\"", "answer.upper() == \"yes\"", "answer.lower() == \"yes\""], a: 2, hints: ["The capitals make them different.", "\"YES\" isn't the same as \"yes\".", null], why: "Lowercase it first, then compare." },
    { setup: ["phone = \"0412 345 678\""], goal: "Print <strong>0412345678</strong>.", opts: ["phone.replace(\" \", \"\")", "phone.replace(\"\", \" \")", "phone.replace(\" \", \"-\")"], a: 0, hints: [null, "Old first, then new. This puts spaces everywhere.", "That swaps the spaces for dashes."], why: "Replacing every space with \"\" removes them." },
    { setup: ["first = \"micro\"", "second = \"bit\""], goal: "Print <strong>9</strong>: the length of micro:bit.", opts: ["len(first + second)", "len(first + \":\" + second)", "len(first) + second"], a: 1, hints: ["That leaves out the colon: 8.", null, "len(first) is a number, and you can't add text to it."], why: "Build the full text first, then count it." },
    { setup: ["city = \"perth\""], goal: "Print <strong>PERTH, WA</strong>.", opts: ["city + \", WA\".upper()", "city.upper() + \", wa\"", "city.upper() + \", WA\""], a: 2, hints: ["Only \", WA\" is uppercased: perth, WA.", "The state is in small letters: PERTH, wa.", null], why: "Uppercase the city, then join the rest." }
  ] },
  s4: { kind: "InputLab", data: [
    { toggle: "Remove <code>.lower()</code>",
      lines: ['answer = input("Do you like Python? ")', 'if answer.lower() == "yes":', '    display.scroll("Great!")', "else:", '    display.scroll("Oh no")'],
      off: ['answer = input("Do you like Python? ")', 'if answer == "yes":', '    display.scroll("Great!")', "else:", '    display.scroll("Oh no")'],
      targets: [["Type yes", o => !o.off && o.typed === "yes" && o.shown === "Great!"],
        ["Type YES in capitals", o => !o.off && o.typed === "YES" && o.shown === "Great!"],
        ["Type Yes with a capital Y", o => !o.off && o.typed === "Yes" && o.shown === "Great!"],
        ["Remove .lower() and type YES", o => o.off && o.typed === "YES" && o.shown === "Oh no"]],
      explain: o => o.off ? `Without lower(), Python compares "${esc(o.typed)}" with "yes" exactly, and capitals make them different.`
        : o.typed ? `answer.lower() turned "${esc(o.typed)}" into "${esc(o.typed.toLowerCase())}" before comparing.` : "" },
    { toggle: "Remove <code>len()</code>",
      lines: ['word = input("Word: ")', "if len(word) > 6:", '    display.scroll("Long")', "else:", '    display.scroll("Short")'],
      off: ['word = input("Word: ")', "if word > 6:", '    display.scroll("Long")', "else:", '    display.scroll("Short")'],
      targets: [["Find a word that's Long", o => !o.off && o.shown === "Long"],
        ["Try a word with exactly 6 letters", o => !o.off && [...o.typed].length === 6 && o.shown === "Short"],
        ["Type two words with a space between them", o => !o.off && o.typed.trim().includes(" ") && !!o.shown],
        ["Remove len() and see the error", o => o.off && o.error === "TypeError"]],
      explain: o => o.error === "TypeError" ? "Without len(), Python tries to compare the text itself with the number 6."
        : o.shown ? `"${esc(o.typed)}" has ${[...o.typed].length} characters${o.typed.includes(" ") ? " (spaces count too)" : ""}, so ${[...o.typed].length} > 6 is ${[...o.typed].length > 6 ? "True" : "False"}.` : "" },
    { toggle: "Remove <code>.upper()</code>", lines: ["name = input(\"Name: \")", "display.scroll(\"HI \" + name.upper())"], off: ["name = input(\"Name: \")", "display.scroll(\"HI \" + name)"], targets: [["Type a name in lowercase", o => !o.off && /^[a-z]+$/.test(o.typed) && o.shown === "HI " + o.typed.toUpperCase()], ["Type a name with a number in it", o => !o.off && /\d/.test(o.typed) && !!o.shown], ["Press Enter without typing anything", o => !o.off && o.typed === "" && o.shown === "HI "], ["Remove .upper() and type sam", o => o.off && o.typed === "sam" && o.shown === "HI sam"]], explain: o => o.off ? `Without upper(), the name scrolls exactly as you typed it: "${esc(o.typed)}".` : o.typed === "" ? "An empty string has nothing to make uppercase, so only HI scrolls." : o.shown ? `upper() turned "${esc(o.typed)}" into "${esc(o.typed.toUpperCase())}". Digits and symbols don't change.` : "" },
    { toggle: "Remove <code>.replace()</code>", lines: ["text = input(\"Text: \")", "print(text.replace(\" \", \"_\"))"], off: ["text = input(\"Text: \")", "print(text)"], targets: [["Type two words and see the underscore", o => !o.off && o.typed.includes(" ") && o.out === o.typed.split(" ").join("_")], ["Type text with no spaces", o => !o.off && o.typed !== "" && !o.typed.includes(" ") && o.out === o.typed], ["Remove .replace() and type two words", o => o.off && o.typed.includes(" ")]], explain: o => o.off ? "Without replace(), the spaces stay as they are." : o.typed.includes(" ") ? "replace() swapped every space for an underscore." : o.typed ? "There were no spaces to replace, so the text didn't change. No error either." : "" }
  ] },
  s5: { kind: "Parsons", data: [
    { task: "Shout it: ask for a message and scroll it in uppercase.",
      sol: ['message = input("Message: ")', "loud = message.upper()", "display.scroll(loud)"],
      traps: { "loud = upper(message)": "upper() is a method. It goes after a dot: message.upper().", 'display.scroll("loud")': "The quotes make it the word loud, not the variable." } },
    { task: "Long or short: scroll Long if the word has more than 6 characters, otherwise Short.",
      sol: ['word = input("Word: ")', "if len(word) > 6:", '    display.scroll("Long")', "else:", '    display.scroll("Short")'],
      traps: { "if word > 6:": "Compare the length, len(word), not the word itself.", 'if len(word) > "6":': "\"6\" in quotes is text. Compare with the number 6." } },
    { task: "Swap a word: replace Sam with Ana in the sentence and print it.",
      sol: ['sentence = "Sam is learning Python"', 'new = sentence.replace("Sam", "Ana")', "print(new)"],
      traps: { 'new = sentence.replace("Ana", "Sam")': "Old first, then new. This looks for Ana, which isn't there.", "print(sentence)": "replace() gives back a new string. sentence itself doesn't change." } },
    { task: "Whisper it: ask for a message and print it in lowercase.", sol: ["message = input(\"Message: \")", "quiet = message.lower()", "print(quiet)"], traps: { "quiet = lower(message)": "lower() is a method: it goes after a dot, message.lower().", "print(\"quiet\")": "The quotes make it the word quiet, not the variable." } },
    { task: "Ask for a name and print how many characters it has.", sol: ["name = input(\"Name: \")", "count = len(name)", "print(count)"], traps: { "count = name.len()": "len() is a function: len(name).", "count = len(\"name\")": "\"name\" in quotes is the 4-letter word name." } },
    { task: "Swap cats for dogs and scroll the result.", sol: ["text = \"I like cats\"", "text = text.replace(\"cats\", \"dogs\")", "display.scroll(text)"], traps: { "text.replace(\"cats\", \"dogs\")": "replace() gives back a new string. Store it, or text stays the same.", "text = text.replace(\"dogs\", \"cats\")": "Old first, then new." }, out: ["I like dogs"] },
    { task: "Ask if the user is ready, and accept yes in any capitals.", sol: ["answer = input(\"Ready? \")", "if answer.lower() == \"yes\":", "    display.show(Image.YES)", "else:", "    display.show(Image.NO)"], traps: { "if answer == \"yes\":": "Without lower(), YES wouldn't match.", "if answer.lower() == \"YES\":": "Lowercase text can never equal \"YES\"." } },
    { task: "Print a name and its length: Ana has 3 letters.", sol: ["name = \"Ana\"", "size = len(name)", "print(name + \" has \" + str(size) + \" letters\")"], traps: { "print(name + \" has \" + size + \" letters\")": "size is a number: convert it with str().", "size = len(Ana)": "Ana without quotes is a variable that doesn't exist." } },
    { task: "Shout a greeting: print HELLO, SAM!", sol: ["name = \"Sam\"", "greeting = \"Hello, \" + name + \"!\"", "print(greeting.upper())"], traps: { "print(greeting.Upper())": "Method names are lower case: upper().", "print(upper(greeting))": "upper() goes after a dot: greeting.upper()." } },
    { task: "Remove every space from a phrase and print it.", sol: ["phrase = \"a b c\"", "joined = phrase.replace(\" \", \"\")", "print(joined)"], traps: { "joined = phrase.replace(\"\", \" \")": "Old first, then new: find \" \" and replace it with \"\".", "joined = phrase - \" \"": "You can't subtract text." } },
    { task: "Ask for a word and print it twice in capitals: HIHI.", sol: ["word = input(\"Word: \")", "loud = word.upper()", "print(loud * 2)"], traps: { "print(loud + 2)": "You can't add a number to text. * repeats it.", "loud = word.lower()": "lower() gives small letters." } },
    { task: "Check that a password has 8 or more characters.", sol: ["password = input(\"Password: \")", "if len(password) >= 8:", "    print(\"OK\")", "else:", "    print(\"Too short\")"], traps: { "if password >= 8:": "Compare the length, not the text.", "if len(password) > 8:": "> 8 would reject a password of exactly 8 characters." } },
    { task: "Make a hashtag: print #microbit from the words micro bit.", sol: ["words = \"micro bit\"", "tag = \"#\" + words.replace(\" \", \"\")", "print(tag)"], traps: { "tag = \"#\" + words": "That keeps the space: #micro bit.", "tag = # + words.replace(\" \", \"\")": "# needs quotes. On its own it starts a comment." } },
    { task: "Ask for a name and scroll it in capitals after Hi: Hi SAM.", sol: ["name = input(\"Name: \")", "message = \"Hi \" + name.upper()", "display.scroll(message)"], traps: { "message = \"Hi \" + name.upper": "upper needs brackets: upper().", "message = \"Hi\" + name.upper()": "There's no space after Hi: you'd get HiSAM." } },
    { task: "Print the length of Hello, World! with a label: Length: 13.", sol: ["text = \"Hello, World!\"", "length = len(text)", "print(\"Length: \" + str(length))"], traps: { "print(\"Length: \" + length)": "length is a number: convert it with str().", "length = text.len()": "len() is a function: len(text)." } }
  ], extra: [["from microbit import *"], "Check the order: get the text first, change it, then show it."] },
  s6: { kind: "Quiz", data: [
    { code: 'print(len("micro:bit"))', ask: "What does this print?", opts: ["8", "9", "10"], a: 1, why: "m-i-c-r-o-:-b-i-t is 9 characters (the colon counts)." },
    { code: 'print("Hello, World!".upper())', ask: "What does this print?", opts: ["HELLO, WORLD!", "hello, world!", "Hello, World!"], a: 0, why: "upper() converts every letter to uppercase." },
    { code: 'text = "I like cats"\nprint(text.replace("cats", "dogs"))', ask: "What does this print?", opts: ["I like cats", "dogs", "I like dogs"], a: 2, why: "replace swaps \"cats\" for \"dogs\"." },
    { code: "", ask: 'Which function would make "YES" match "yes"?', opts: ["len()", "lower()", "replace()"], a: 1, why: "\"YES\".lower() gives \"yes\"." },
    { code: 'text = "Hello"\ntext.upper()\nprint(text)', ask: "What does this print?", opts: ["HELLO", "Hello", "An error"], a: 1, why: "upper() doesn't change text. It gives back a new string, which is thrown away here." },
    { code: 'print("ab" * 3)', ask: "What does this print?", opts: ["ab3", "An error", "ababab"], a: 2, why: "A string times a whole number repeats it." },
    { code: 'print(len("  hi  "))', ask: "What does this print?", opts: ["2", "4", "6"], a: 2, why: "The four spaces count as well as h and i." },
    { code: 'print("banana".replace("an", "AN"))', ask: "What does this print?", opts: ["bANana", "bANANa", "BANANA"], a: 1, why: "replace() swaps every \"an\", and there are two." },
    { code: "print(\"Hi\".lower())", ask: "What does this print?", opts: ["HI", "hi", "Hi"], a: 1, why: "lower() makes every letter small." },
    { code: "print(len(\"a b\"))", ask: "What does this print?", opts: ["2", "3", "1"], a: 1, why: "The space between a and b counts." },
    { code: "print(\"cat\".replace(\"c\", \"h\"))", ask: "What does this print?", opts: ["cat", "hat", "hcat"], a: 1, why: "Every c is swapped for h." },
    { code: "", ask: "Which line makes text all capitals?", opts: ["text.upper()", "upper(text)", "text.UPPER()"], a: 0, why: "upper() is a method, written in small letters after a dot." },
    { code: "name = \"ANA\"\nprint(name.lower() == \"ana\")", ask: "What does this print?", opts: ["False", "ana", "True"], a: 2, why: "\"ANA\".lower() is \"ana\", so the comparison is True." },
    { code: "print(len(\"\"))", ask: "What does this print?", opts: ["0", "1", "An error"], a: 0, why: "An empty string has no characters." },
    { code: "word = \"hello\"\nprint(word.replace(\"l\", \"L\"))", ask: "What does this print?", opts: ["heLlo", "heLLo", "HELLO"], a: 1, why: "replace() swaps every l, and there are two." }
  ] },
  s7: { kind: "BugHunt", data: [
    { goal: "Print HELLO.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nAttributeError: 'str' object has no attribute 'Upper'",
      lines: ["from microbit import *", "", 'text = "Hello"', "print(text.Upper())"],
      bug: "print(text.Upper())", fixes: ["print(text.upper())", "print(upper(text))", "print(text.UPPER())"], why: "Method names are lower case: upper(), and they go after a dot.", out: [] },
    { goal: "Print how many characters are in word (9).", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nAttributeError: 'str' object has no attribute 'len'",
      lines: ["from microbit import *", "", 'word = "micro:bit"', "print(word.len())"],
      bug: "print(word.len())", fixes: ["print(len(word))", "print(word.length())", "print(len.word)"], why: "len() is a function, not a method. The string goes inside the brackets.", out: [] },
    { goal: "Print Hello, micro:bit!", symptom: "Prints Hello, World!",
      lines: ["from microbit import *", "", 'text = "Hello, World!"', 'text.replace("World", "micro:bit")', "print(text)"],
      bug: 'text.replace("World", "micro:bit")', fixes: ['text = text.replace("World", "micro:bit")', 'text.replace("micro:bit", "World")', 'replace(text, "World", "micro:bit")'], why: "replace() gives back a new string. Store it, or text stays the same.", out: [] },
    { goal: "Print Hello, micro:bit!", symptom: "Prints Hello, World!",
      lines: ["from microbit import *", "", 'text = "Hello, World!"', 'print(text.replace("micro:bit", "World"))'],
      bug: 'print(text.replace("micro:bit", "World"))', fixes: ['print(text.replace("World", "micro:bit"))', 'print(text.replace("World"))', 'print(text.replace("Hello", "micro:bit"))'], why: "replace(old, new): the word to find comes first.", out: [] },
    { goal: "Accept yes in any mix of capitals.", symptom: "Do you like Python? YES\n(scrolls Oh no)",
      lines: ["from microbit import *", "", 'answer = input("Do you like Python? ")', 'if answer == "yes":', '    display.scroll("Great!")', "else:", '    display.scroll("Oh no")'],
      bug: 'if answer == "yes":', fixes: ['if answer.lower() == "yes":', 'if answer.upper() == "yes":', 'if answer == "YES":'], why: "Lowercase the answer first, then compare it with \"yes\".", out: ["Great!"] },
    { goal: "Scroll Long for words over 6 characters.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: unsupported types for __gt__: 'int', 'str'",
      lines: ["from microbit import *", "", 'word = "elephant"', 'if len(word) > "6":', '    display.scroll("Long")'],
      bug: 'if len(word) > "6":', fixes: ["if len(word) > 6:", "if word > 6:", "if len(word) > len(6):"], why: "len() gives a number, so compare it with the number 6, not the text \"6\".", out: ["Long"] },
    { goal: "Scroll the name Sam.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 3, in <module>\nNameError: name 'Sam' isn't defined",
      lines: ["from microbit import *", "", "name = Sam", "display.scroll(name)"],
      bug: "name = Sam", fixes: ['name = "Sam"', "name = str(Sam)", "name = 'Sam"], why: "Text needs quotes. Without them, Python looks for a variable called Sam.", out: ["Sam"] },
    { goal: "Print Length: 5.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: can't convert 'int' object to str implicitly",
      lines: ["from microbit import *", "", 'text = "Hello"', 'print("Length: " + len(text))'],
      bug: 'print("Length: " + len(text))', fixes: ['print("Length: " + str(len(text)))', 'print("Length: " + len("text"))', 'print("Length: " + "len(text)")'], why: "len() gives a number, so turn it into text with str() before joining.", out: [] },
    { goal: "Print hello in lowercase.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nAttributeError: 'str' object has no attribute 'Lower'", lines: ["from microbit import *", "", "text = \"HELLO\"", "print(text.Lower())"], bug: "print(text.Lower())", fixes: ["print(text.lower())", "print(lower(text))", "print(text.LOWER())"], why: "Method names are lower case, and they go after a dot.", out: [] },
    { goal: "Print the length of name (3).", symptom: "Prints 4", lines: ["from microbit import *", "", "name = \"Sam\"", "print(len(\"name\"))"], bug: "print(len(\"name\"))", fixes: ["print(len(name))", "print(len(Sam))", "print(name.len())"], why: "\"name\" in quotes is the word name, which has 4 letters. Use the variable.", out: [] },
    { goal: "Scroll the text with dashes: a-b-c.", symptom: "Scrolls a b c", lines: ["from microbit import *", "", "text = \"a b c\"", "text.replace(\" \", \"-\")", "display.scroll(text)"], bug: "text.replace(\" \", \"-\")", fixes: ["text = text.replace(\" \", \"-\")", "text.replace(\"-\", \" \")", "text = text.replace(\"-\", \" \")"], why: "replace() gives back a new string. Store it in text.", out: ["a-b-c"] },
    { goal: "Accept no in any capitals, and scroll Stopping.", symptom: "Want to stop? NO\n(scrolls Keep going)", lines: ["from microbit import *", "", "answer = input(\"Want to stop? \")", "if answer == \"no\":", "    display.scroll(\"Stopping\")", "else:", "    display.scroll(\"Keep going\")"], bug: "if answer == \"no\":", fixes: ["if answer.lower() == \"no\":", "if answer.upper() == \"no\":", "if answer == \"No\":"], why: "Lowercase the answer first, then compare it with \"no\".", out: ["Stopping"] },
    { goal: "Print the message 3 times on one line: HiHiHi.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 5, in <module>\nTypeError: can't multiply sequence by non-int of type 'str'", lines: ["from microbit import *", "", "msg = \"Hi\"", "times = \"3\"", "print(msg * times)"], bug: "times = \"3\"", fixes: ["times = 3", "times = '3'", "times = 3.0"], why: "A string can only be repeated a whole number of times, so times must be the int 3.", out: [] },
    { goal: "Print how many digits are in the year (4).", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: object of type 'int' has no len()", lines: ["from microbit import *", "", "year = 2026", "print(len(year))"], bug: "print(len(year))", fixes: ["print(len(str(year)))", "print(len(int(year)))", "print(str(len(year)))"], why: "len() works on text, so turn the number into a string first.", out: [] },
    { goal: "Replace every o with a zero: Hell0 W0rld.", symptom: "Prints Hello World", lines: ["from microbit import *", "", "text = \"Hello World\"", "print(text.replace(\"O\", \"0\"))"], bug: "print(text.replace(\"O\", \"0\"))", fixes: ["print(text.replace(\"o\", \"0\"))", "print(text.replace(\"0\", \"o\"))", "print(text.replace(\"O\", \"o\"))"], why: "replace() matches capitals exactly, and there's no capital O.", out: [] }
  ] }
};

export const challenges = {
  d: [
    { title: "Change case", level: "Starter",
      steps: ["Ask for your name with input().", "Print it in uppercase.", "Print it in lowercase."],
      starter: "from microbit import *\n\nname = input(\"What is your name? \")\n",
      solution: "from microbit import *\n\nname = input(\"What is your name? \")\nprint(name.upper())\nprint(name.lower())",
      tip: "Class activity 8.6, part 1." },
    { title: "Count characters", level: "Starter",
      steps: ["Ask the user for a sentence.", "Print how many characters it has."],
      starter: "from microbit import *\n\nsentence = input(\"Type a sentence: \")\n",
      solution: "from microbit import *\n\nsentence = input(\"Type a sentence: \")\nprint(\"That has \" + str(len(sentence)) + \" characters\")",
      tip: "len() gives a number, so use str() to join it into the message." },
    { title: "Replace a word", level: "Core",
      steps: ["Ask for a sentence.", "Ask for a word to find and a word to swap in.", "Print the sentence with the word replaced."],
      starter: "from microbit import *\n\nsentence = input(\"Sentence: \")\nold = input(\"Word to find: \")\nnew = input(\"Replace it with: \")\n",
      solution: "from microbit import *\n\nsentence = input(\"Sentence: \")\nold = input(\"Word to find: \")\nnew = input(\"Replace it with: \")\nprint(sentence.replace(old, new))",
      tip: "Class activity 8.6, part 3. What happens if the word isn't in the sentence?" },
    { title: "Full name", level: "Core",
      steps: ["Ask for a first name and a last name.", "Join them with a space between.", "Print and scroll the full name."],
      starter: "from microbit import *\n\nfirst = input(\"First name: \")\nlast = input(\"Last name: \")\n",
      solution: "from microbit import *\n\nfirst = input(\"First name: \")\nlast = input(\"Last name: \")\nfull = first + \" \" + last\nprint(full)\ndisplay.scroll(full)",
      tip: "Class activity 8.6, part 4. Don't forget the \" \" in the middle." }
  ],
  s: [
    { title: "Shout it", level: "Starter",
      steps: ["Ask for a message with input().", "Scroll it in uppercase."],
      starter: "from microbit import *\n\nmessage = input(\"Message: \")\n",
      solution: "from microbit import *\n\nmessage = input(\"Message: \")\ndisplay.scroll(message.upper())",
      tip: "From the Strings slides." },
    { title: "Long or short?", level: "Core",
      steps: ["Ask for a word.", "If it has more than 6 characters, show \"Long\".", "Otherwise show \"Short\"."],
      starter: "from microbit import *\n\nword = input(\"Word: \")\n",
      solution: "from microbit import *\n\nword = input(\"Word: \")\nif len(word) > 6:\n    display.scroll(\"Long\")\nelse:\n    display.scroll(\"Short\")",
      tip: "From the Strings slides. Try a word with exactly 6 letters." },
    { title: "Swap a word", level: "Core",
      steps: ["Write a sentence that includes your name.", "Replace your name with a friend's name.", "Print the new sentence."],
      starter: "from microbit import *\n\nsentence = \"Sam is learning Python\"\n",
      solution: "from microbit import *\n\nsentence = \"Sam is learning Python\"\nnew = sentence.replace(\"Sam\", \"Ana\")\nprint(new)",
      tip: "From the Strings slides. replace() gives back a new string, so store it." },
    { title: "Word stats", level: "Stretch",
      steps: ["Ask for a sentence.", "Print its length, the uppercase and lowercase versions.", "Print it with every space replaced by a dash."],
      starter: "from microbit import *\n\nsentence = input(\"Sentence: \")\n",
      solution: "from microbit import *\n\nsentence = input(\"Sentence: \")\nprint(\"Length: \" + str(len(sentence)))\nprint(sentence.upper())\nprint(sentence.lower())\nprint(sentence.replace(\" \", \"-\"))",
      tip: "All four string functions in one program." }
  ]
};
