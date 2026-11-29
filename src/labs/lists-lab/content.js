// Content for the Lists Lab.
// First generated from lists-lab/index.html by tools/extract-lab.mjs; edit this file directly from now on.
// Each activity is { kind, data }: kind picks the component in src/activities, data is its rounds or questions.
import { MB_HEAD } from "../../lib/python.js";

export const meta = {
  "slug": "lists-lab",
  "brand": "ICTPRG302 Lists Lab",
  "title": "Lists Lab",
  "key": "ictprg302-lists-progress",
  "chKey": "ictprg302-lists-challenges",
  "next": {
    "href": "../file-lab/index.html",
    "label": "Next: File Lab →"
  },
  "psKeywords": [
    "EACH",
    "IN"
  ]
};

export const topics = [
  {
    "id": "lists",
    "label": "Creating &amp; changing lists",
    "eyebrow": "Topic 10",
    "title": "Lists",
    "lead": "A list stores many values in a single variable, like a row of numbered boxes. Perfect for collections such as sensor readings or names.",
    "acts": [
      {
        "id": "a1",
        "tag": "Activity 1",
        "title": "Boxes and indexes",
        "brief": "Picture a list as a row of boxes, numbered from 0. Click the box each question asks for.",
        "roundLabel": "List",
        "nextLabel": "Next list →"
      },
      {
        "id": "a2",
        "tag": "Activity 2",
        "title": "What's at that index?",
        "brief": "Read each list and work out what the code gives back. Watch out for an index that doesn't exist."
      },
      {
        "id": "a3",
        "tag": "Activity 3",
        "title": "List playground",
        "brief": "Lists can grow and shrink. Use the buttons to change the list and watch the boxes and the Python. Hit every target, including the errors."
      },
      {
        "id": "a4",
        "tag": "Activity 4",
        "title": "Predict the list",
        "brief": "Each program changes a list. Predict what's printed, then run it and watch the list in the Variables panel.",
        "roundLabel": "Program",
        "nextLabel": "Next program →"
      },
      {
        "id": "a5",
        "tag": "Activity 5",
        "title": "Assemble the program",
        "brief": "",
        "roundLabel": "Puzzle"
      },
      {
        "id": "a8",
        "tag": "Activity 6",
        "title": "Translate it",
        "brief": "Choose the Python for each line of the plan. ADD … TO THE END OF is append(), and the first item is always index 0.",
        "roundLabel": "Plan",
        "nextLabel": "Next plan →"
      },
      {
        "id": "a6",
        "tag": "Activity 7",
        "title": "Quick quiz: lists",
        "brief": "Indexes, list functions and len(). Answer all of them correctly to finish."
      },
      {
        "id": "a7",
        "tag": "Activity 8",
        "title": "Spot the bug",
        "brief": "Each program uses a list wrongly. Click the line with the bug, then choose the fix.",
        "roundLabel": "Bug",
        "nextLabel": "Next bug →"
      }
    ],
    "real": {
      "key": "a",
      "title": "Class activity 10.6",
      "intro": "Manage a list of your favourite micro:bit projects. Work through the four parts in order in the micro:bit Python editor."
    }
  },
  {
    "id": "list-loops",
    "label": "Lists &amp; loops",
    "eyebrow": "Topic 10.5",
    "title": "Lists and loops",
    "lead": "Loops are the natural way to work through every item in a list: to print them, add them up, or build a new list from the ones you want.",
    "acts": [
      {
        "id": "b1",
        "tag": "Activity 1",
        "title": "Loop through a list",
        "brief": "Lists and loops go hand in hand. Predict what each loop prints, then watch the loop variable change in the Variables panel.",
        "roundLabel": "Program",
        "nextLabel": "Next program →"
      },
      {
        "id": "b2",
        "tag": "Activity 2",
        "title": "Temperature logger",
        "brief": "The slides' program: it appends a reading every second while the temperature is below 25, then prints them all with a for loop. Drag the temperature while it runs and watch the list grow."
      },
      {
        "id": "b3",
        "tag": "Activity 3",
        "title": "Dry run the plan",
        "brief": "Predict what each plan displays, then watch the trace table record every step through the list.",
        "roundLabel": "Plan",
        "nextLabel": "Next plan →"
      },
      {
        "id": "b4",
        "tag": "Activity 4",
        "title": "Which loop works?",
        "brief": "Each goal has three attempts. Pick the loop that does exactly what the goal asks. The others are off by one, crash, or print too much.",
        "roundLabel": "Goal",
        "nextLabel": "Next goal →"
      },
      {
        "id": "b7",
        "tag": "Activity 5",
        "title": "Complete the plan",
        "brief": "Choose the right word, number or symbol for each blank so the plan meets its goal. Then compare it with the Python.",
        "roundLabel": "Plan",
        "nextLabel": "Next plan →"
      },
      {
        "id": "b5",
        "tag": "Activity 6",
        "title": "Quick quiz: lists and loops",
        "brief": "Looping through lists with for and range(len()). Answer all of them correctly to finish."
      },
      {
        "id": "b6",
        "tag": "Activity 7",
        "title": "Spot the bug",
        "brief": "Each loop over a list has one bug, often an index that's off by one. Click the line, then choose the fix.",
        "roundLabel": "Bug",
        "nextLabel": "Next bug →"
      }
    ],
    "real": {
      "key": "b",
      "title": "Lists and loops challenges",
      "intro": "These collect data into lists and loop through it. The temperature logger is the slides' program."
    }
  }
];

export const activities = {
  a1: { kind: "IndexClicker", data: [
    { name: "letters", items: [..."UNSTOPPABLE"], prompts: [
      { q: "Click letters[0]", i: 0, why: "The first box is index 0." },
      { q: "Click letters[5]", i: 5, why: "Index 5 is the sixth box, because counting starts at 0." },
      { q: "Click the last item. What is its index?", i: 10, why: "11 elements, so the indexes go from 0 to 10." },
      { q: "Click letters[2]", i: 2 },
      { q: "Click the first P", i: 5, hint: "There are two P's. Which comes first?", why: "The first P is at index 5 and the second is at index 6." }] },
    { name: "numbers", items: [10, 20, 30, 40, 50], prompts: [
      { q: "Click numbers[2]", i: 2, why: "numbers[2] is the third item: 30." },
      { q: "Click the box holding 50", i: 4, why: "50 is at index 4, not 5." },
      { q: "Click numbers[1]", i: 1 },
      { q: "Click numbers[len(numbers) - 1]", i: 4, hint: "len(numbers) is 5, so 5 - 1 is…", why: "len(list) - 1 is always the index of the last item." }] },
    { name: "words", items: ["micro:bit", "python", "code"], prompts: [
      { q: "Click words[1]", i: 1 },
      { q: "Click words[0]", i: 0 },
      { q: "Click the last item", i: 2, why: "Three items, so the last index is 2." }] },
    { name: "temps", items: [18, 21, 25, 19, 23, 30], prompts: [{ q: "Click temps[3]", i: 3, why: "temps[3] is the fourth box: 19." }, { q: "Click the box holding 30", i: 5, why: "30 is the last item. Six items means the last index is 5." }, { q: "Click temps[len(temps) - 2]", i: 4, hint: "len(temps) is 6, so 6 - 2 is…", why: "len(temps) - 2 is the second-to-last box." }] }
  ] },
  a2: { kind: "Quiz", data: [
    { code: "numbers = [10, 20, 30, 40, 50]\nprint(numbers[2])", ask: "What is printed?", opts: ["20", "30", "40"], a: 1, why: "Indexes start at 0, so index 2 is the third item." },
    { code: "numbers = [10, 20, 30, 40, 50]\nprint(numbers[0])", ask: "What is printed?", opts: ["20", "An error", "10"], a: 2, why: "Index 0 is the first item." },
    { code: "numbers = [10, 20, 30, 40, 50]\nprint(numbers[5])", ask: "What happens?", opts: ["50", "0", "An error: index out of range"], a: 2, why: "Five items means indexes 0 to 4. There is no box 5, so it's an IndexError." },
    { code: 'words = ["micro:bit", "python", "code"]\nprint(words[1])', ask: "What is printed?", opts: ["micro:bit", "python", "code"], a: 1, why: "Index 1 is the second item." },
    { code: "numbers = [10, 20, 30, 40, 50]\nprint(len(numbers) - 1)", ask: "What is printed? (It's the index of the last item.)", opts: ["4", "5", "6"], a: 0, why: "len is 5, so the last index is 5 - 1 = 4." },
    { code: "numbers = [10, 20, 30, 40, 50]\nprint(numbers[1] + numbers[2])", ask: "What is printed?", opts: ["2030", "50", "30"], a: 1, why: "numbers[1] is 20 and numbers[2] is 30. They're numbers, so + adds them." },
    { code: 'pets = ["cat", "dog", "fish"]\npets[1] = "bird"\nprint(pets)', ask: "What is printed?", opts: ["['cat', 'dog', 'bird']", "['bird', 'dog', 'fish']", "['cat', 'bird', 'fish']"], a: 2, why: "Index 1 is \"dog\", which is replaced by \"bird\". Python prints strings in a list with single quotes." },
    { code: 'letters = ["U", "N", "S", "T", "O", "P"]\nprint(letters[3])', ask: "What is printed?", opts: ["S", "T", "O"], a: 1, why: "U is 0, N is 1, S is 2, T is 3." },
    { code: "colours = [\"red\", \"green\", \"blue\"]\nprint(colours[2])", ask: "What is printed?", opts: ["green", "blue", "An error"], a: 1, why: "red is 0, green is 1, blue is 2." },
    { code: "nums = [5, 10, 15]\nprint(nums[0] + nums[2])", ask: "What is printed?", opts: ["15", "25", "20"], a: 2, why: "nums[0] is 5 and nums[2] is 15: 5 + 15 = 20." },
    { code: "letters = [\"a\", \"b\", \"c\", \"d\"]\nprint(letters[len(letters) - 1])", ask: "What is printed?", opts: ["d", "c", "An error"], a: 0, why: "len(letters) - 1 is 3, the index of the last item." },
    { code: "nums = [7, 8, 9]\nprint(nums[3])", ask: "What happens?", opts: ["9", "An error: index out of range", "0"], a: 1, why: "Three items means indexes 0, 1 and 2. There's no box 3." },
    { code: "nums = [2, 4, 6, 8]\nprint(nums[1] * 2)", ask: "What is printed?", opts: ["4", "8", "12"], a: 1, why: "nums[1] is 4, and 4 * 2 is 8." },
    { code: "days = [\"Mon\", \"Tue\", \"Wed\"]\ndays[0] = \"Sun\"\nprint(days[0])", ask: "What is printed?", opts: ["Mon", "Sun", "Tue"], a: 1, why: "Box 0 was changed to \"Sun\" before it was printed." },
    { code: "nums = [10, 20, 30]\nprint(len(nums))", ask: "What is printed?", opts: ["2", "3", "30"], a: 1, why: "len() counts the items. The last index is 2, but there are 3 items." }
  ] },
  a3: { kind: "ListPlayground", data: {
    name: "pets", start: ["cat", "dog", "fish"],
    targets: [
      ["Add bird to the end", st => st.action === "append" && st.arg === "bird" && !st.err, "append() always adds to the end."],
      ["Put hamster at the front", st => st.action === "insert" && st.list[0] === "hamster" && !st.err, "insert(0, …) puts it at index 0 and moves everything else along."],
      ["Remove dog", st => st.action === "remove" && st.arg === "dog" && !st.err, "remove() takes the item itself and removes the first match."],
      ["Take the last item off with pop()", st => st.action === "pop" && !st.err, "pop() with no index removes the last item and gives it back."],
      ["Change the item at index 1", st => st.action === "set" && st.idx === 1 && !st.err, "list[1] = … replaces what's in box 1. The list stays the same length."],
      ["Try to remove something that isn't in the list", st => st.action === "remove" && st.err === "ValueError", "remove() raises a ValueError if it can't find the item."],
      ["Use an index that's too big", st => st.err === "IndexError", "There's no box with that index: IndexError."],
      ["Empty the list completely", st => st.list.length === 0, "[] is an empty list. pop() on it now would be an IndexError."],
      ["Insert a pet in the middle, at index 1", st => st.action === "insert" && st.idx === 1 && !st.err, "Everything from index 1 onwards moves one place to the right."],
      ["Take the first item off with pop(0)", st => st.action === "popi" && st.idx === 0 && !st.err, "pop(0) takes out the first item and gives it back."],
      ["Add a pet that's already in the list", st => st.action === "append" && !st.err && st.list.filter(x => x === st.arg).length >= 2, "A list can hold the same value more than once."],
      ["Make the list longer than 5 items", st => st.list.length > 5, "append() and insert() both make the list longer."],
      ["Change the last item", st => st.action === "set" && !st.err && st.idx === st.list.length - 1, "The last index is always len(list) - 1."],
      ["Use pop() on an empty list", st => st.action.startsWith("pop") && st.err === "IndexError" && st.list.length === 0, "There's nothing to take out, so pop() raises an IndexError."],
      ["Insert at an index past the end of the list", st => st.action === "insert" && !st.err && st.idx >= st.list.length, "insert() with a big index just adds to the end. No error!"]
    ]
  } },
  a4: { kind: "Predict", data: [
    { lines: ['pets = ["cat", "dog"]', 'pets.append("fish")', "print(pets)"], opts: ["['cat', 'dog', 'fish']", "['fish', 'cat', 'dog']", "['cat', 'dog']"], a: 0, why: "append() adds to the end." },
    { lines: ["nums = [1, 2, 3]", "nums.insert(0, 99)", "print(nums)"], opts: ["[1, 2, 3, 99]", "[99, 1, 2, 3]", "[1, 99, 2, 3]"], a: 1, why: "insert(0, 99) puts 99 at index 0, the front." },
    { lines: ["nums = [5, 8, 5, 2]", "nums.remove(5)", "print(nums)"], opts: ["[8, 2]", "[8, 5, 2]", "[5, 8, 2]"], a: 1, why: "remove() only takes out the first matching item." },
    { lines: ["nums = [4, 6, 8]", "x = nums.pop()", "print(x)"], opts: ["4", "8", "[4, 6]"], a: 1, why: "pop() removes the last item and gives it back, so x is 8." },
    { lines: ["nums = [4, 6, 8]", "nums.pop(0)", "print(nums)"], opts: ["[4, 6]", "[6, 8]", "[4, 8]"], a: 1, why: "pop(0) removes the item at index 0." },
    { lines: ["readings = []", "readings.append(21)", "readings.append(22)", "print(len(readings))"], opts: ["0", "2", "22"], a: 1, why: "Two readings were added to the empty list." },
    { lines: ["a = [1, 2]", "b = a + [3]", "print(b)"], opts: ["[1, 2, 3]", "[4, 5]", "An error"], a: 0, why: "+ joins two lists together." },
    { lines: ['names = ["Ana", "Sam"]', 'names.insert(1, "Lee")', 'names[0] = "Mo"', "print(names)"], opts: ["['Mo', 'Lee', 'Sam']", "['Ana', 'Mo', 'Sam']", "['Mo', 'Sam', 'Lee']"], a: 0, why: "Lee goes in at index 1, then index 0 (Ana) is replaced by Mo." },
    { lines: ["nums = [1, 2, 3]", "nums.append(4)", "nums.pop(0)", "print(nums)"], opts: ["[1, 2, 3]", "[2, 3, 4]", "[1, 2, 3, 4]"], a: 1, why: "4 goes on the end, then pop(0) takes 1 off the front." },
    { lines: ["pets = [\"cat\"]", "pets.insert(0, \"dog\")", "pets.append(\"fish\")", "print(pets)"], opts: ["['cat', 'dog', 'fish']", "['fish', 'dog', 'cat']", "['dog', 'cat', 'fish']"], a: 2, why: "dog goes in at the front, fish at the end." },
    { lines: ["nums = [10, 20, 30]", "nums[2] = nums[0]", "print(nums)"], opts: ["[10, 20, 10]", "[30, 20, 10]", "[10, 20, 30]"], a: 0, why: "Box 2 gets a copy of what's in box 0." },
    { lines: ["letters = [\"a\", \"b\", \"c\"]", "x = letters.pop(1)", "print(x)"], opts: ["c", "b", "['a', 'c']"], a: 1, why: "pop(1) removes the item at index 1 and gives it back." },
    { lines: ["nums = []", "nums.append(5)", "nums.append(5)", "print(len(nums))"], opts: ["1", "5", "2"], a: 2, why: "Both 5s are added: a list can hold the same value twice." },
    { lines: ["a = [1, 2]", "a = a + a", "print(a)"], opts: ["[1, 2, 1, 2]", "[2, 4]", "[1, 2]"], a: 0, why: "+ joins a list to a copy of itself." },
    { lines: ["nums = [3, 6, 9]", "nums.remove(6)", "nums.insert(1, 7)", "print(nums)"], opts: ["[3, 6, 7, 9]", "[3, 7, 9]", "[7, 3, 9]"], a: 1, why: "6 is removed, then 7 goes in at index 1, where 6 was." }
  ] },
  a5: { kind: "Parsons", data: [
    { task: "Create a list of micro:bit projects, add a new one, then print the list.",
      sol: ['projects = ["Heart beat", "Dice", "Thermometer"]', 'projects.append("Compass")', "print(projects)"],
      traps: { 'projects.add("Compass")': "Lists use append(), not add(). add() would be an AttributeError.", 'projects = "Heart beat", "Dice", "Thermometer"': "Without square brackets this isn't a list." } },
    { task: "Remove Dice from the list, then scroll how many projects are left.",
      sol: ['projects = ["Heart beat", "Dice", "Thermometer"]', 'projects.remove("Dice")', "display.scroll(len(projects))"],
      traps: { "projects.remove(1)": "remove() takes the item itself, not its index. 1 isn't in the list.", "display.scroll(projects.len())": "len() is a function: len(projects)." },
      out: ["2"] },
    { task: "Print every project, one per line.",
      sol: ['projects = ["Heart beat", "Dice", "Thermometer"]', "for project in projects:", "    print(project)"],
      traps: { "for project in range(projects):": "range() needs a number, not a list. Loop over the list itself.", "print(project)": "The print must be indented, so it's inside the loop." } },
    { task: "Make an empty list, add 3 and then 7, and print it.", sol: ["nums = []", "nums.append(3)", "nums.append(7)", "print(nums)"], traps: { "nums.append(3, 7)": "append() takes one item at a time.", "nums = ()": "Square brackets make a list: []." } },
    { task: "Print the first colour, then the last one.", sol: ["colours = [\"red\", \"green\", \"blue\"]", "print(colours[0])", "print(colours[2])"], traps: { "print(colours[3])": "Three items: the last index is 2.", "print(colours[1])": "Index 1 is the middle colour." } },
    { task: "Swap the second item for 99 and print the list.", sol: ["nums = [1, 2, 3]", "nums[1] = 99", "print(nums)"], traps: { "nums[2] = 99": "The second item is index 1.", "nums[1] == 99": "== compares. A single = changes the item." } },
    { task: "Put Mo at the front of the queue.", sol: ["queue = [\"Ana\", \"Sam\"]", "queue.insert(0, \"Mo\")", "print(queue)"], traps: { "queue.insert(\"Mo\", 0)": "insert(index, item): the position comes first.", "queue.append(\"Mo\")": "append() adds to the back of the queue." } },
    { task: "Take the last reading off the list and scroll it.", sol: ["readings = [21, 22, 23]", "last = readings.pop()", "display.scroll(last)"], traps: { "last = readings.pop(3)": "There's no index 3: the last one is index 2.", "last = readings.remove()": "remove() needs the item you want to remove." }, out: ["23"] },
    { task: "Remove maybe from the list of answers.", sol: ["answers = [\"yes\", \"maybe\", \"no\"]", "answers.remove(\"maybe\")", "print(answers)"], traps: { "answers.remove(1)": "remove() takes the item, not its index.", "answers.pop(\"maybe\")": "pop() takes an index, not the item." } },
    { task: "Print how many items are on the shopping list.", sol: ["shopping = [\"eggs\", \"milk\", \"bread\"]", "count = len(shopping)", "print(count)"], traps: { "count = shopping.len()": "len() is a function: len(shopping).", "count = len(\"shopping\")": "In quotes it's the word shopping: 8 characters." } },
    { task: "Join [3, 4] onto a list and print the result.", sol: ["a = [1, 2]", "both = a + [3, 4]", "print(both)"], traps: { "both = a.append([3, 4])": "append() changes a and gives back None.", "both = a + 3, 4": "Add a list, in square brackets." } },
    { task: "Double the first number in the list.", sol: ["nums = [5, 6, 7]", "nums[0] = nums[0] * 2", "print(nums)"], traps: { "nums[0] * 2": "That works out 10 but doesn't store it.", "nums = nums * 2": "That repeats the whole list." } },
    { task: "Add a name the user types to the list.", sol: ["names = [\"Ana\"]", "names.append(input(\"Name: \"))", "print(names)"], traps: { "names.append(\"input\")": "In quotes, input is just a word.", "names = input(\"Name: \")": "That replaces the whole list with text." } },
    { task: "Print the middle item of a five-item list.", sol: ["nums = [10, 20, 30, 40, 50]", "middle = nums[2]", "print(middle)"], traps: { "middle = nums[3]": "Index 3 is the fourth item.", "middle = nums(2)": "Indexes go in square brackets." } },
    { task: "Make a list of three temperatures and scroll the first one.", sol: ["temps = [18, 21, 24]", "display.scroll(temps[0])"], traps: { "display.scroll(temps[1])": "Index 1 is the second item.", "display.scroll(temps)": "That scrolls the whole list." }, out: ["18"] }
  ], extra: [["from microbit import *"], "Check the order: the list has to exist before you can change it or loop over it."] },
  a8: { kind: "PseudoTranslate", data: [
    { ps: ["SET pets TO [\"cat\", \"dog\"]", "ADD \"fish\" TO THE END OF pets", "PRINT pets"], py: ["pets = [\"cat\", \"dog\"]", "pets.append(\"fish\")", "print(pets)"], distractors: ["pets.add(\"fish\")", "pets = pets + \"fish\"", "pets.insert(0, \"fish\")"], head: MB_HEAD, why: "ADD … TO THE END OF is append() in Python." },
    { ps: ["SET nums TO []", "ADD 5 TO THE END OF nums", "DISPLAY the length of nums"], py: ["nums = []", "nums.append(5)", "display.scroll(len(nums))"], distractors: ["nums.append[5]", "display.scroll(nums.len())", "display.scroll(len(\"nums\"))"], head: MB_HEAD, why: "len() counts the items in the list." },
    { ps: ["SET colours TO [\"red\", \"blue\"]", "PRINT the first item of colours"], py: ["colours = [\"red\", \"blue\"]", "print(colours[0])"], distractors: ["print(colours[1])", "print(colours(0))", "print(colours.first())"], head: MB_HEAD, why: "The first item is index 0, in square brackets." },
    { ps: ["SET nums TO [3, 6, 9]", "PRINT the last item of nums"], py: ["nums = [3, 6, 9]", "print(nums[len(nums) - 1])"], distractors: ["print(nums[len(nums)])", "print(nums[3])", "print(len(nums))"], head: MB_HEAD, why: "len(nums) - 1 is always the last index." },
    { ps: ["SET pets TO [\"cat\", \"dog\", \"fish\"]", "REMOVE \"dog\" FROM pets", "PRINT pets"], py: ["pets = [\"cat\", \"dog\", \"fish\"]", "pets.remove(\"dog\")", "print(pets)"], distractors: ["pets.remove(1)", "pets.pop(\"dog\")", "pets.delete(\"dog\")"], head: MB_HEAD, why: "remove() takes the item itself." },
    { ps: ["SET names TO [\"Ana\", \"Sam\"]", "PUT \"Mo\" AT THE FRONT OF names", "PRINT names"], py: ["names = [\"Ana\", \"Sam\"]", "names.insert(0, \"Mo\")", "print(names)"], distractors: ["names.insert(\"Mo\", 0)", "names.append(\"Mo\")", "names[0] = \"Mo\""], head: MB_HEAD, why: "The front is index 0, and insert() takes the index first." },
    { ps: ["SET nums TO [1, 2, 3]", "CHANGE the item at index 1 of nums TO 20", "PRINT nums"], py: ["nums = [1, 2, 3]", "nums[1] = 20", "print(nums)"], distractors: ["nums[2] = 20", "nums[1] == 20", "nums.insert(1, 20)"], head: MB_HEAD, why: "Assigning to an index replaces that item." },
    { ps: ["SET readings TO [21, 22]", "TAKE the last item OFF readings", "PRINT readings"], py: ["readings = [21, 22]", "readings.pop()", "print(readings)"], distractors: ["readings.pop(2)", "readings.remove()", "readings.pop(22)"], head: MB_HEAD, why: "pop() with no index takes the last item off." },
    { ps: ["SET temps TO [18, 20, 22]", "FOR EACH t IN temps", "    PRINT t", "END FOR"], py: ["temps = [18, 20, 22]", "for t in temps:", "    print(t)", null], distractors: ["for t in range(temps):", "for temps in t:", "    print(temps)"], head: MB_HEAD, why: "FOR EACH … IN … is for … in … in Python." },
    { ps: ["SET total TO 0", "FOR EACH n IN [2, 4, 6]", "    ADD n TO total", "END FOR", "PRINT total"], py: ["total = 0", "for n in [2, 4, 6]:", "    total = total + n", null, "print(total)"], distractors: ["total = n", "for n in range(2, 4, 6):", "    total = total + 1"], head: MB_HEAD, why: "PRINT total is after END FOR, so it isn't indented." },
    { ps: ["SET words TO [\"hi\", \"yo\"]", "FOR EACH w IN words", "    PRINT w in capitals", "END FOR"], py: ["words = [\"hi\", \"yo\"]", "for w in words:", "    print(w.upper())", null], distractors: ["    print(words.upper())", "    print(upper(w))", "for w in range(words):"], head: MB_HEAD, why: "upper() works on each word w, not on the whole list." },
    { ps: ["SET big TO []", "FOR EACH n IN [4, 9, 2]", "    IF n > 5 THEN", "        ADD n TO THE END OF big", "    END IF", "END FOR", "PRINT big"], py: ["big = []", "for n in [4, 9, 2]:", "    if n > 5:", "        big.append(n)", null, null, "print(big)"], distractors: ["    if n > 5", "        big = n", "        big.append(5)"], head: MB_HEAD, why: "END IF and END FOR have no Python line: the indentation ends them." },
    { ps: ["SET pets TO [\"cat\", \"dog\"]", "FOR EACH index i OF pets", "    PRINT i AND pets[i]", "END FOR"], py: ["pets = [\"cat\", \"dog\"]", "for i in range(len(pets)):", "    print(i, pets[i])", null], distractors: ["for i in pets:", "for i in range(len(pets) - 1):", "    print(i, pets)"], head: MB_HEAD, why: "range(len(pets)) gives every index." },
    { ps: ["SET readings TO []", "REPEAT 3 TIMES", "    ADD the temperature TO THE END OF readings", "END REPEAT", "DISPLAY readings"], py: ["readings = []", "for i in range(3):", "    readings.append(temperature())", null, "display.scroll(readings)"], distractors: ["    readings = temperature()", "for i in range(readings):", "    readings.append(temperature)"], head: MB_HEAD, why: "Each trip round adds one reading to the end of the list." },
    { ps: ["SET a TO [1, 2]", "SET b TO a JOINED WITH [3]", "PRINT b"], py: ["a = [1, 2]", "b = a + [3]", "print(b)"], distractors: ["b = a.append(3)", "b = a + 3", "b = [a, 3]"], head: MB_HEAD, why: "+ joins two lists into a new one." }
  ] },
  a6: { kind: "Quiz", data: [
    { code: "numbers = [10, 20, 30, 40, 50]\nprint(numbers[2])", ask: "What is numbers[2]?", opts: ["20", "30", "40"], a: 1, why: "Indexes start at 0, so index 2 is the third item: 30." },
    { code: "", ask: "A list has 11 elements. What is the index of the last one?", opts: ["11", "10", "12"], a: 1, why: "Indexes go from 0 to 10." },
    { code: "", ask: "Which function adds an item to the end of a list?", opts: ["append()", "insert()", "pop()"], a: 0, why: "append(item) adds to the end." },
    { code: 'pets = ["cat", "dog", "fish"]\npets[1] = "bird"', ask: "After this code, what is in the list?", opts: ['["cat", "dog", "bird"]', '["bird", "dog", "fish"]', '["cat", "bird", "fish"]'], a: 2, why: "Index 1 is \"dog\", which is replaced by \"bird\"." },
    { code: "print(len([5, 8, 2, 9]))", ask: "What does len([5, 8, 2, 9]) return?", opts: ["3", "4", "5"], a: 1, why: "There are 4 items in the list." },
    { code: "", ask: "Which function removes and gives back the last item?", opts: ["remove()", "pop()", "append()"], a: 1, why: "pop() with no index removes and returns the last item." },
    { code: "nums = [3, 1, 3]\nnums.remove(3)\nprint(nums)", ask: "What is printed?", opts: ["[1]", "[1, 3]", "[3, 1]"], a: 1, why: "remove() only removes the first 3." },
    { code: "empty = []\nprint(len(empty))", ask: "What is printed?", opts: ["0", "1", "An error"], a: 0, why: "[] is an empty list with no items." },
    { code: "", ask: "Which line makes an empty list?", opts: ["items = []", "items = ()", "items = empty"], a: 0, why: "Square brackets with nothing inside make an empty list." },
    { code: "nums = [1, 2, 3]\nnums.append(4)\nprint(len(nums))", ask: "What is printed?", opts: ["3", "4", "5"], a: 1, why: "append() added a fourth item." },
    { code: "", ask: "What does insert(0, x) do?", opts: ["Replaces the first item with x", "Puts x at the end", "Puts x at the front"], a: 2, why: "Index 0 is the front. Everything else moves along one." },
    { code: "nums = [4, 5, 6]\nprint(nums.pop())", ask: "What is printed?", opts: ["4", "6", "[4, 5]"], a: 1, why: "pop() removes the last item and gives it back." },
    { code: "pets = [\"cat\", \"dog\"]\npets.remove(\"cat\")\nprint(pets)", ask: "What is printed?", opts: ["['dog']", "['cat']", "[]"], a: 0, why: "cat is removed, leaving just dog." },
    { code: "", ask: "A list has 4 items. Which index does NOT exist?", opts: ["0", "3", "4"], a: 2, why: "Four items means indexes 0 to 3." },
    { code: "x = [1, 2] + [3]\nprint(x)", ask: "What is printed?", opts: ["[1, 2, 3]", "[4, 5]", "An error"], a: 0, why: "+ joins two lists." }
  ] },
  a7: { kind: "BugHunt", data: [
    { goal: "Print the first item (10).", symptom: "Prints 20",
      lines: ["from microbit import *", "", "numbers = [10, 20, 30, 40, 50]", "print(numbers[1])"],
      bug: "print(numbers[1])", fixes: ["print(numbers[0])", "print(numbers(0))", "print(numbers[10])"], why: "The first item is index 0. Indexes use square brackets.", out: [] },
    { goal: "Print the last item (50).", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nIndexError: list index out of range",
      lines: ["from microbit import *", "", "numbers = [10, 20, 30, 40, 50]", "print(numbers[5])"],
      bug: "print(numbers[5])", fixes: ["print(numbers[4])", "print(numbers[len(numbers)])", "print(numbers[5 - 0])"], why: "Five items means the last index is 4. len(numbers) is 5, which is one too many.", out: [] },
    { goal: "Add bird to the end of the list.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nAttributeError: 'list' object has no attribute 'add'",
      lines: ["from microbit import *", "", 'pets = ["cat", "dog"]', 'pets.add("bird")', "print(pets)"],
      bug: 'pets.add("bird")', fixes: ['pets.append("bird")', 'pets.append["bird"]', 'pets = pets + "bird"'], why: "Lists use append(), with round brackets.", out: [] },
    { goal: "Make a list of three numbers.", symptom: "  File \"main.py\", line 3\nSyntaxError: invalid syntax",
      lines: ["from microbit import *", "", "numbers = [10, 20 30]", "print(numbers[1])"],
      bug: "numbers = [10, 20 30]", fixes: ["numbers = [10, 20, 30]", "numbers = [10; 20; 30]", "numbers = [10 20 30]"], why: "Items in a list are separated by commas.", out: [] },
    { goal: "Remove the dog.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nValueError: list.remove(x): x not in list",
      lines: ["from microbit import *", "", 'pets = ["cat", "dog", "fish"]', 'pets.remove("hamster")', "print(pets)"],
      bug: 'pets.remove("hamster")', fixes: ['pets.remove("dog")', "pets.remove(1)", 'pets.pop("dog")'], why: "remove() takes the item that's actually in the list.", out: [] },
    { goal: "Print the middle item (30).", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: list indices must be integers, not float",
      lines: ["from microbit import *", "", "numbers = [10, 20, 30, 40, 50]", "print(numbers[len(numbers) / 2])"],
      bug: "print(numbers[len(numbers) / 2])", fixes: ["print(numbers[int(len(numbers) / 2)])", "print(numbers[len(numbers) / 2.0])", 'print(numbers["2"])'], why: "/ gives a float (2.5), but indexes must be whole numbers. int() turns 2.5 into 2.", out: [] },
    { goal: "Put Lee at index 1.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: 'str' object cannot be interpreted as an integer",
      lines: ["from microbit import *", "", 'names = ["Ana", "Sam"]', 'names.insert("Lee", 1)', "print(names)"],
      bug: 'names.insert("Lee", 1)', fixes: ['names.insert(1, "Lee")', 'names.append(1, "Lee")', 'names[1] = "Lee"'], why: "insert(index, item): the position comes first. names[1] = would replace Sam instead of adding Lee.", out: [] },
    { goal: "Change the second pet to bird.", symptom: "Prints ['cat', 'dog', 'bird']",
      lines: ["from microbit import *", "", 'pets = ["cat", "dog", "fish"]', 'pets[2] = "bird"', "print(pets)"],
      bug: 'pets[2] = "bird"', fixes: ['pets[1] = "bird"', 'pets[1] == "bird"', 'pets.append("bird")'], why: "The second item is index 1. == only compares; it doesn't change anything.", out: [] },
    { goal: "Print the third item (30).", symptom: "Prints 40", lines: ["from microbit import *", "", "nums = [10, 20, 30, 40]", "print(nums[3])"], bug: "print(nums[3])", fixes: ["print(nums[2])", "print(nums[4])", "print(nums[1])"], why: "Counting from 0, the third item is index 2.", out: [] },
    { goal: "Add 4 to the end of the list.", symptom: "Prints [4, 1, 2, 3]", lines: ["from microbit import *", "", "nums = [1, 2, 3]", "nums.insert(0, 4)", "print(nums)"], bug: "nums.insert(0, 4)", fixes: ["nums.append(4)", "nums.insert(1, 4)", "nums.insert(4, 0)"], why: "insert(0, …) adds to the front. append() adds to the end.", out: [] },
    { goal: "Remove the 5 from the list.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nValueError: list.remove(x): x not in list", lines: ["from microbit import *", "", "nums = [5, 6]", "nums.remove(\"5\")", "print(nums)"], bug: "nums.remove(\"5\")", fixes: ["nums.remove(5)", "nums.remove(0)", "nums.pop(5)"], why: "The list holds the number 5, not the text \"5\".", out: [] },
    { goal: "Print how many pets there are (3).", symptom: "Prints 4", lines: ["from microbit import *", "", "pets = [\"cat\", \"dog\", \"fish\"]", "print(len(pets) + 1)"], bug: "print(len(pets) + 1)", fixes: ["print(len(pets))", "print(len(pets) - 1)", "print(pets[len(pets)])"], why: "len() already counts the items. Don't add 1.", out: [] },
    { goal: "Print the last item, whatever the length of the list.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nIndexError: list index out of range", lines: ["from microbit import *", "", "nums = [4, 5, 6]", "print(nums[len(nums)])"], bug: "print(nums[len(nums)])", fixes: ["print(nums[len(nums) - 1])", "print(nums[len(nums) + 1])", "print(nums[len(nums) - 2])"], why: "len(nums) is one past the last index. Take 1 away.", out: [] },
    { goal: "Change the first name to Mo.", symptom: "Prints ['Ana', 'Sam', 'Mo']", lines: ["from microbit import *", "", "names = [\"Ana\", \"Sam\"]", "names.append(\"Mo\")", "print(names)"], bug: "names.append(\"Mo\")", fixes: ["names[0] = \"Mo\"", "names[1] = \"Mo\"", "names.insert(0, \"Mo\")"], why: "To change an item, assign to its index. insert() would add Mo instead of replacing Ana.", out: [] },
    { goal: "Take the first item off and print it (7).", symptom: "Prints 9", lines: ["from microbit import *", "", "nums = [7, 8, 9]", "x = nums.pop()", "print(x)"], bug: "x = nums.pop()", fixes: ["x = nums.pop(0)", "x = nums.pop(1)", "x = nums.pop(-1)"], why: "pop() with no index takes the last item. pop(0) takes the first.", out: [] }
  ] },
  b1: { kind: "Predict", data: [
    { lines: ['pets = ["cat", "dog", "fish"]', "for pet in pets:", "    print(pet)"], opts: ["cat dog fish", "pet pet pet", "['cat', 'dog', 'fish']"], a: 0, why: "The loop variable pet holds each item in turn." },
    { lines: ['pets = ["cat", "dog", "fish"]', "for i in range(len(pets)):", "    print(i)"], opts: ["1 2 3", "0 1 2", "cat dog fish"], a: 1, why: "range(len(pets)) is range(3): the indexes 0, 1, 2." },
    { lines: ['pets = ["cat", "dog", "fish"]', "for i in range(len(pets)):", "    print(pets[i])"], opts: ["0 1 2", "cat dog fish", "dog fish"], a: 1, why: "pets[i] uses each index to get each item." },
    { lines: ["temps = [21, 22, 24]", "for i in range(0, len(temps)):", '    print(str(i + 1) + ":" + str(temps[i]))'], opts: ["0:21 1:22 2:24", "1:21 2:22 3:24", "21 22 24"], a: 1, why: "This is the slides' example. i + 1 numbers the readings from 1 instead of 0." },
    { lines: ["total = 0", "for n in [3, 5, 2]:", "    total = total + n", "print(total)"], opts: ["10", "3", "352"], a: 0, why: "3 + 5 + 2 = 10. print is after the loop, so it runs once." },
    { lines: ["nums = [4, 9, 2, 7]", "big = []", "for n in nums:", "    if n > 5:", "        big.append(n)", "print(big)"], opts: ["[9, 7]", "[4, 2]", "[4, 9, 2, 7]"], a: 0, why: "Only the numbers that pass the if are appended." },
    { lines: ["count = 0", 'for word in ["yes", "no", "yes"]:', '    if word == "yes":', "        count = count + 1", "print(count)"], opts: ["1", "2", "3"], a: 1, why: "Two of the three words are \"yes\"." },
    { lines: ['names = ["Ana", "Sam"]', "for name in names:", "    print(name.upper())"], opts: ["Ana Sam", "ANA SAM", "NAMES"], a: 1, why: "Each name is made uppercase as it's printed." },
    { lines: ["nums = [1, 2, 3]", "for n in nums:", "    print(n * 10)"], opts: ["1 2 3", "[10, 20, 30]", "10 20 30"], a: 2, why: "Each item is multiplied by 10 as it's printed." },
    { lines: ["words = [\"hi\", \"bye\"]", "for w in words:", "    print(len(w))"], opts: ["2 3", "2", "hi bye"], a: 0, why: "len(w) counts the letters in each word." },
    { lines: ["count = 0", "for t in [18, 25, 30]:", "    if t > 20:", "        count = count + 1", "print(count)"], opts: ["3", "2", "1"], a: 1, why: "25 and 30 are bigger than 20." },
    { lines: ["nums = [5, 6]", "for i in range(len(nums)):", "    print(str(i) + \":\" + str(nums[i]))"], opts: ["1:5 2:6", "5:0 6:1", "0:5 1:6"], a: 2, why: "i is the index, and nums[i] is the item in that box." },
    { lines: ["out = []", "for p in [\"a\", \"b\"]:", "    out.append(p * 2)", "print(out)"], opts: ["['aa', 'bb']", "['a', 'b', 'a', 'b']", "['a2', 'b2']"], a: 0, why: "Each letter is repeated, then appended to the new list." },
    { lines: ["nums = [3, 1, 2]", "for n in nums:", "    if n == 1:", "        print(\"found\")"], opts: ["found found found", "found", "1"], a: 1, why: "Only one item is equal to 1." },
    { lines: ["temps = [20, 22]", "for i in range(len(temps)):", "    temps[i] = temps[i] + 1", "print(temps)"], opts: ["[20, 22]", "[1, 1]", "[21, 23]"], a: 2, why: "Using the index changes the list itself, box by box." }
  ] },
  b2: { kind: "Logger", data: {
    listName: "temperatures",
    lines: ["temperatures = []", "temp = temperature()", "while temp < 25:", "    temperatures.append(temp)", "    sleep(1000)", "    temp = temperature()",
      'print("Readings before 25 degrees: " + str(len(temperatures)))', "for i in range(0, len(temperatures)):", '    message = str((i+1)) + ":" + str(temperatures[i])', "    print(message)"],
    targets: [
      ["Log at least 3 readings, then warm it up to 25 to stop", o => o.done && o.count >= 3],
      ["Log readings with at least two different temperatures", o => o.done && new Set(o.list).size >= 2],
      ["Start at 25 or warmer: how many readings?", o => o.done && o.count === 0],
      ["Log exactly 5 readings", o => o.done && o.count === 5],
      ["Log exactly 1 reading", o => o.done && o.count === 1],
      ["Log exactly 2 readings", o => o.done && o.count === 2],
      ["Log exactly 4 readings", o => o.done && o.count === 4],
      ["Log 8 or more readings", o => o.done && o.count >= 8],
      ["Log 3 or more readings that are all the same", o => o.done && o.count >= 3 && new Set(o.list).size === 1],
      ["Log a reading of 24, just under the limit", o => o.done && o.list.includes(24)],
      ["Log a reading of 15 or colder", o => o.done && o.list.some(t => t <= 15)],
      ["Log 3 or more readings that go up each time", o => o.done && o.count >= 3 && o.list.every((t, i) => i === 0 || t > o.list[i - 1])],
      ["Log 3 or more readings that go down each time", o => o.done && o.count >= 3 && o.list.every((t, i) => i === 0 || t < o.list[i - 1])],
      ["Make the first of 3 or more readings the warmest", o => o.done && o.count >= 3 && o.list.every(t => t <= o.list[0]) && o.list.slice(1).some(t => t < o.list[0])],
      ["Log a reading of 10, the coldest the slider goes", o => o.done && o.list.includes(10)]
    ]
  } },
  b3: { kind: "PseudoTrace", data: [
    { ps: ["SET readings TO [21, 23, 22]", "SET total TO 0", "FOR EACH r IN readings", "    ADD r TO total", "END FOR", "DISPLAY total"],
      given: "No input. Follow the loop through the list.", q: "What is displayed?", opts: ["22", "66", "3"], a: 1,
      steps: [{ l: 1, vars: { readings: "[21, 23, 22]" } }, { l: 2, vars: { total: "0" } }, { l: 3, vars: { r: "21" } }, { l: 4, vars: { total: "21" } }, { l: 3, vars: { r: "23" } }, { l: 4, vars: { total: "44" } }, { l: 3, vars: { r: "22" } }, { l: 4, vars: { total: "66" } }, { l: 6, out: "66" }],
      why: "r takes each reading in turn, and total keeps a running sum: 21 + 23 + 22 = 66." },
    { ps: ["SET highest TO 0", "FOR EACH r IN [21, 25, 23]", "    IF r > highest THEN", "        SET highest TO r", "    END IF", "END FOR", "DISPLAY highest"],
      given: "No input. This finds the largest reading.", q: "What is displayed?", opts: ["23", "25", "21"], a: 1,
      steps: [{ l: 1, vars: { highest: "0" } }, { l: 2, vars: { r: "21" } }, { l: 3, check: "21 > 0 → True" }, { l: 4, vars: { highest: "21" } }, { l: 2, vars: { r: "25" } }, { l: 3, check: "25 > 21 → True" }, { l: 4, vars: { highest: "25" } }, { l: 2, vars: { r: "23" } }, { l: 3, check: "23 > 25 → False" }, { l: 7, out: "25" }],
      why: "highest only changes when a bigger reading comes along, so it ends at 25." },
    { ps: ["SET hot TO 0", "FOR EACH r IN [19, 26, 24, 27]", "    IF r >= 25 THEN", "        ADD 1 TO hot", "    END IF", "END FOR", "DISPLAY hot"],
      given: "No input. This counts the hot readings.", q: "What is displayed?", opts: ["1", "2", "4"], a: 1,
      steps: [{ l: 1, vars: { hot: "0" } }, { l: 2, vars: { r: "19" } }, { l: 3, check: "19 >= 25 → False" }, { l: 2, vars: { r: "26" } }, { l: 3, check: "26 >= 25 → True" }, { l: 4, vars: { hot: "1" } }, { l: 2, vars: { r: "24" } }, { l: 3, check: "24 >= 25 → False" }, { l: 2, vars: { r: "27" } }, { l: 3, check: "27 >= 25 → True" }, { l: 4, vars: { hot: "2" } }, { l: 7, out: "2" }],
      why: "Only 26 and 27 are 25 or more." },
    { ps: ["SET evens TO []", "FOR EACH n IN [1, 2, 3, 4]", "    IF n is even THEN", "        ADD n TO THE END OF evens", "    END IF", "END FOR", "DISPLAY evens"],
      given: "No input. This builds a new list.", q: "What is displayed?", opts: ["[1, 3]", "[2, 4]", "[4]"], a: 1,
      steps: [{ l: 1, vars: { evens: "[]" } }, { l: 2, vars: { n: "1" } }, { l: 3, check: "1 is even → False" }, { l: 2, vars: { n: "2" } }, { l: 3, check: "2 is even → True" }, { l: 4, vars: { evens: "[2]" } }, { l: 2, vars: { n: "3" } }, { l: 3, check: "3 is even → False" }, { l: 2, vars: { n: "4" } }, { l: 3, check: "4 is even → True" }, { l: 4, vars: { evens: "[2, 4]" } }, { l: 7, out: "[2, 4]" }],
      why: "\"Add to the end\" is append() in Python. Only the even numbers are added." },
    { ps: ["SET nums TO [2, 4, 6]", "SET total TO 0", "FOR EACH n IN nums", "    ADD n TO total", "END FOR", "DISPLAY total"], given: "No input.", q: "What is displayed?", opts: ["12", "6", "246"], a: 0, steps: [{ l: 1, vars: { nums: "[2, 4, 6]" } }, { l: 2, vars: { total: "0" } }, { l: 3, vars: { n: "2" } }, { l: 4, vars: { total: "2" } }, { l: 3, vars: { n: "4" } }, { l: 4, vars: { total: "6" } }, { l: 3, vars: { n: "6" } }, { l: 4, vars: { total: "12" } }, { l: 6, out: "12" }], why: "2 + 4 + 6 = 12." },
    { ps: ["SET count TO 0", "FOR EACH w IN [\"yes\", \"no\", \"yes\", \"yes\"]", "    IF w == \"yes\" THEN", "        ADD 1 TO count", "    END IF", "END FOR", "DISPLAY count"], given: "No input. This counts the yes answers.", q: "What is displayed?", opts: ["4", "3", "1"], a: 1, steps: [{ l: 1, vars: { count: "0" } }, { l: 2, vars: { w: "yes" } }, { l: 3, check: "\"yes\" == \"yes\" → True" }, { l: 4, vars: { count: "1" } }, { l: 2, vars: { w: "no" } }, { l: 3, check: "\"no\" == \"yes\" → False" }, { l: 2, vars: { w: "yes" } }, { l: 3, check: "\"yes\" == \"yes\" → True" }, { l: 4, vars: { count: "2" } }, { l: 2, vars: { w: "yes" } }, { l: 3, check: "\"yes\" == \"yes\" → True" }, { l: 4, vars: { count: "3" } }, { l: 7, out: "3" }], why: "Three of the four answers are \"yes\"." },
    { ps: ["SET lowest TO 100", "FOR EACH r IN [21, 18, 24]", "    IF r < lowest THEN", "        SET lowest TO r", "    END IF", "END FOR", "DISPLAY lowest"], given: "No input. This finds the smallest reading.", q: "What is displayed?", opts: ["21", "100", "18"], a: 2, steps: [{ l: 1, vars: { lowest: "100" } }, { l: 2, vars: { r: "21" } }, { l: 3, check: "21 < 100 → True" }, { l: 4, vars: { lowest: "21" } }, { l: 2, vars: { r: "18" } }, { l: 3, check: "18 < 21 → True" }, { l: 4, vars: { lowest: "18" } }, { l: 2, vars: { r: "24" } }, { l: 3, check: "24 < 18 → False" }, { l: 7, out: "18" }], why: "lowest starts high, so the first reading replaces it. Only 18 is lower after that." },
    { ps: ["SET big TO []", "FOR EACH n IN [3, 8, 5, 10]", "    IF n > 5 THEN", "        ADD n TO THE END OF big", "    END IF", "END FOR", "DISPLAY big"], given: "No input. This builds a new list.", q: "What is displayed?", opts: ["[8, 10]", "[8, 5, 10]", "[3, 5]"], a: 0, steps: [{ l: 1, vars: { big: "[]" } }, { l: 2, vars: { n: "3" } }, { l: 3, check: "3 > 5 → False" }, { l: 2, vars: { n: "8" } }, { l: 3, check: "8 > 5 → True" }, { l: 4, vars: { big: "[8]" } }, { l: 2, vars: { n: "5" } }, { l: 3, check: "5 > 5 → False" }, { l: 2, vars: { n: "10" } }, { l: 3, check: "10 > 5 → True" }, { l: 4, vars: { big: "[8, 10]" } }, { l: 7, out: "[8, 10]" }], why: "5 > 5 is False, so only 8 and 10 are added." },
    { ps: ["SET total TO 0", "FOR EACH n IN [1, 2, 3]", "    ADD n TO total", "    PRINT total", "END FOR"], given: "No input. PRINT is inside the loop.", q: "What is printed?", opts: ["6", "1, 3, 6", "1, 2, 3"], a: 1, steps: [{ l: 1, vars: { total: "0" } }, { l: 2, vars: { n: "1" } }, { l: 3, vars: { total: "1" } }, { l: 4, out: "1" }, { l: 2, vars: { n: "2" } }, { l: 3, vars: { total: "3" } }, { l: 4, out: "3" }, { l: 2, vars: { n: "3" } }, { l: 3, vars: { total: "6" } }, { l: 4, out: "6" }], why: "The running total is printed every time round." },
    { ps: ["SET doubled TO []", "FOR EACH n IN [1, 2, 3]", "    ADD n * 2 TO THE END OF doubled", "END FOR", "DISPLAY doubled"], given: "No input.", q: "What is displayed?", opts: ["[1, 2, 3]", "[1, 2, 3, 1, 2, 3]", "[2, 4, 6]"], a: 2, steps: [{ l: 1, vars: { doubled: "[]" } }, { l: 2, vars: { n: "1" } }, { l: 3, vars: { doubled: "[2]" } }, { l: 2, vars: { n: "2" } }, { l: 3, vars: { doubled: "[2, 4]" } }, { l: 2, vars: { n: "3" } }, { l: 3, vars: { doubled: "[2, 4, 6]" } }, { l: 5, out: "[2, 4, 6]" }], why: "Each number is doubled before it's added to the new list." },
    { ps: ["SET longest TO \"\"", "FOR EACH w IN [\"hi\", \"hello\", \"hey\"]", "    IF len(w) > len(longest) THEN", "        SET longest TO w", "    END IF", "END FOR", "DISPLAY longest"], given: "No input. len() counts letters.", q: "What is displayed?", opts: ["hello", "hey", "hi"], a: 0, steps: [{ l: 1, vars: { longest: "" } }, { l: 2, vars: { w: "hi" } }, { l: 3, check: "len(\"hi\") > len(\"\") → True" }, { l: 4, vars: { longest: "hi" } }, { l: 2, vars: { w: "hello" } }, { l: 3, check: "len(\"hello\") > len(\"hi\") → True" }, { l: 4, vars: { longest: "hello" } }, { l: 2, vars: { w: "hey" } }, { l: 3, check: "len(\"hey\") > len(\"hello\") → False" }, { l: 7, out: "hello" }], why: "hello has 5 letters. hey has 3, which isn't more than 5." },
    { ps: ["SET last TO 0", "FOR EACH r IN [5, 9, 7]", "    SET last TO r", "END FOR", "DISPLAY last"], given: "No input.", q: "What is displayed?", opts: ["9", "7", "21"], a: 1, steps: [{ l: 1, vars: { last: "0" } }, { l: 2, vars: { r: "5" } }, { l: 3, vars: { last: "5" } }, { l: 2, vars: { r: "9" } }, { l: 3, vars: { last: "9" } }, { l: 2, vars: { r: "7" } }, { l: 3, vars: { last: "7" } }, { l: 5, out: "7" }], why: "last is replaced every time round, so it ends with the last item." },
    { ps: ["SET evens TO 0", "FOR EACH n IN [1, 2, 3, 4, 5, 6]", "    IF n is even THEN", "        ADD 1 TO evens", "    END IF", "END FOR", "DISPLAY evens"], given: "No input. This counts the even numbers.", q: "What is displayed?", opts: ["6", "12", "3"], a: 2, steps: [{ l: 1, vars: { evens: "0" } }, { l: 2, vars: { n: "1" } }, { l: 3, check: "1 is even → False" }, { l: 2, vars: { n: "2" } }, { l: 3, check: "2 is even → True" }, { l: 4, vars: { evens: "1" } }, { l: 2, vars: { n: "3" } }, { l: 3, check: "3 is even → False" }, { l: 2, vars: { n: "4" } }, { l: 3, check: "4 is even → True" }, { l: 4, vars: { evens: "2" } }, { l: 2, vars: { n: "5" } }, { l: 3, check: "5 is even → False" }, { l: 2, vars: { n: "6" } }, { l: 3, check: "6 is even → True" }, { l: 4, vars: { evens: "3" } }, { l: 7, out: "3" }], why: "2, 4 and 6 are even." },
    { ps: ["SET total TO 0", "SET count TO 0", "FOR EACH r IN [20, 22, 24]", "    ADD r TO total", "    ADD 1 TO count", "END FOR", "DISPLAY total / count"], given: "No input. This works out the average.", q: "What is displayed?", opts: ["22.0", "66", "3"], a: 0, steps: [{ l: 1, vars: { total: "0" } }, { l: 2, vars: { count: "0" } }, { l: 3, vars: { r: "20" } }, { l: 4, vars: { total: "20" } }, { l: 5, vars: { count: "1" } }, { l: 3, vars: { r: "22" } }, { l: 4, vars: { total: "42" } }, { l: 5, vars: { count: "2" } }, { l: 3, vars: { r: "24" } }, { l: 4, vars: { total: "66" } }, { l: 5, vars: { count: "3" } }, { l: 7, out: "22.0" }], why: "66 / 3 = 22.0. / always gives a float." },
    { ps: ["SET found TO \"no\"", "FOR EACH p IN [\"cat\", \"dog\", \"fish\"]", "    IF p == \"dog\" THEN", "        SET found TO \"yes\"", "    END IF", "END FOR", "DISPLAY found"], given: "No input. This searches the list.", q: "What is displayed?", opts: ["no", "yes", "dog"], a: 1, steps: [{ l: 1, vars: { found: "no" } }, { l: 2, vars: { p: "cat" } }, { l: 3, check: "\"cat\" == \"dog\" → False" }, { l: 2, vars: { p: "dog" } }, { l: 3, check: "\"dog\" == \"dog\" → True" }, { l: 4, vars: { found: "yes" } }, { l: 2, vars: { p: "fish" } }, { l: 3, check: "\"fish\" == \"dog\" → False" }, { l: 7, out: "yes" }], why: "found changes to \"yes\" when dog comes along, and nothing changes it back." }
  ] },
  b4: { kind: "CodeMatch", data: [
    { src: ['pets = ["cat", "dog", "fish"]', "# Goal: print every pet, one per line"], a: 0,
      options: [["for pet in pets:", "    print(pet)"], ["for i in range(1, len(pets)):", "    print(pets[i])"], ["for i in range(len(pets) + 1):", "    print(pets[i])"]],
      hints: [null, "Starting at 1 skips cat at index 0.", "range(len(pets) + 1) goes up to index 3, which doesn't exist: IndexError."], why: "Looping over the list itself gives every item, with no index needed." },
    { src: ["temps = [21, 22, 24]", "# Goal: print 1:21, then 2:22, then 3:24"], a: 0,
      options: [["for i in range(0, len(temps)):", '    print(str(i + 1) + ":" + str(temps[i]))'], ["for i in range(0, len(temps)):", '    print(str(i) + ":" + str(temps[i]))'], ["for i in range(0, len(temps)):", '    print(i + 1 + ":" + temps[i])']],
      hints: [null, "This numbers them from 0: 0:21, 1:22 …", "Numbers can't be joined to text without str(): TypeError."], why: "i + 1 turns the index into a reading number, and str() lets it join the text." },
    { src: ["nums = [3, 5, 2]", "# Goal: add them up and print 10, once"], a: 1,
      options: [["total = 0", "for n in nums:", "    total = total + n", "    print(total)"], ["total = 0", "for n in nums:", "    total = total + n", "print(total)"], ["for n in nums:", "    total = 0", "    total = total + n", "print(total)"]],
      hints: ["print is inside the loop, so it prints 3, then 8, then 10.", null, "total is reset to 0 every time round, so it ends at 2."], why: "Start total at 0 before the loop, add inside, print once after." },
    { src: ["readings = []", "# Goal: collect 3 temperature readings in the list"], a: 2,
      options: [["for i in range(3):", "    readings = [temperature()]", "print(readings)"], ["readings.append(temperature())", "print(readings)"], ["for i in range(3):", "    readings.append(temperature())", "print(readings)"]],
      hints: ["This replaces the whole list each time, so only the last reading is kept.", "Without a loop, only one reading is taken."], why: "append() inside the loop adds one reading each time round." },
    { src: ["nums = [1, 2, 3]", "# Goal: print each number doubled: 2, 4, 6"], a: 0, options: [["for n in nums:", "    print(n * 2)"], ["for n in nums:", "    print(nums * 2)"], ["for n in range(nums):", "    print(n * 2)"]], hints: [null, "nums * 2 repeats the whole list.", "range() needs a number, not a list."], why: "Loop over the list and double each item n." },
    { src: ["words = [\"a\", \"b\", \"c\"]", "# Goal: print 0:a, then 1:b, then 2:c"], a: 0, options: [["for i in range(len(words)):", "    print(str(i) + \":\" + words[i])"], ["for w in words:", "    print(str(w) + \":\" + w)"], ["for i in range(len(words)):", "    print(i + \":\" + words[i])"]], hints: [null, "w is the item, not the index: a:a.", "i is a number: it needs str() before joining."], why: "range(len(words)) gives the indexes, and words[i] gives the items." },
    { src: ["temps = [18, 25, 30]", "# Goal: print only the temperatures above 20"], a: 0, options: [["for t in temps:", "    if t > 20:", "        print(t)"], ["for t in temps:", "    if t < 20:", "        print(t)"], ["if temps > 20:", "    print(temps)"]], hints: [null, "< 20 picks the cold ones.", "A whole list can't be compared with a number."], why: "The if inside the loop checks each temperature on its own." },
    { src: ["nums = [4, 7, 1]", "# Goal: count the items and print 3"], a: 0, options: [["count = 0", "for n in nums:", "    count = count + 1", "print(count)"], ["count = 0", "for n in nums:", "    count = count + n", "print(count)"], ["count = 0", "for n in nums:", "    count = 1", "print(count)"]], hints: [null, "Adding n works out the total (12), not the count.", "count is set to 1 every time, so it ends at 1."], why: "Add 1 for each item. (len(nums) would do the same in one step.)" },
    { src: ["names = [\"ana\", \"sam\"]", "# Goal: make a new list of the names in capitals"], a: 0, options: [["big = []", "for name in names:", "    big.append(name.upper())", "print(big)"], ["big = []", "for name in names:", "    big = name.upper()", "print(big)"], ["for name in names:", "    big = []", "    big.append(name.upper())", "print(big)"]], hints: [null, "big is replaced by a string each time, so it ends as SAM.", "big is emptied every time round, so only SAM is left."], why: "Start the new list before the loop and append to it inside." },
    { src: ["nums = [5, 8, 3]", "# Goal: print the largest number (8)"], a: 0, options: [["big = nums[0]", "for n in nums:", "    if n > big:", "        big = n", "print(big)"], ["big = 0", "for n in nums:", "    big = n", "print(big)"], ["big = nums[0]", "for n in nums:", "    if n < big:", "        big = n", "print(big)"]], hints: [null, "big is replaced every time, so it ends with the last item, 3.", "< finds the smallest, not the largest."], why: "big only changes when a bigger number comes along." },
    { src: ["readings = []", "# Goal: add 5 temperature readings to the list"], a: 0, options: [["for i in range(5):", "    readings.append(temperature())", "print(len(readings))"], ["for i in range(5):", "    readings = [temperature()]", "print(len(readings))"], ["for i in range(4):", "    readings.append(temperature())", "print(len(readings))"]], hints: [null, "This replaces the list each time, so only one reading is kept.", "range(4) only takes 4 readings."], why: "append() inside the loop adds one reading each time round." },
    { src: ["pets = [\"cat\", \"dog\"]", "# Goal: print each pet with a number: 1 cat, then 2 dog"], a: 0, options: [["for i in range(len(pets)):", "    print(i + 1, pets[i])"], ["for i in range(len(pets)):", "    print(i, pets[i])"], ["for i in range(1, len(pets)):", "    print(i, pets[i])"]], hints: [null, "This numbers them from 0.", "Starting at 1 skips cat."], why: "i + 1 turns the index into a count that starts at 1." },
    { src: ["nums = [2, 4, 6]", "# Goal: add 1 to every item in the list itself"], a: 0, options: [["for i in range(len(nums)):", "    nums[i] = nums[i] + 1", "print(nums)"], ["for n in nums:", "    n = n + 1", "print(nums)"], ["for i in range(len(nums)):", "    nums[i] = i + 1", "print(nums)"]], hints: [null, "n is a copy of each item. Changing it doesn't change the list.", "This replaces each item with its position: [1, 2, 3]."], why: "To change the list, assign back to nums[i]." },
    { src: ["temps = [21, 22, 23]", "# Goal: print the average temperature (22.0)"], a: 0, options: [["total = 0", "for t in temps:", "    total = total + t", "print(total / len(temps))"], ["total = 0", "for t in temps:", "    total = total + t", "print(total / 2)"], ["total = 0", "for t in temps:", "    total = t", "print(total / len(temps))"]], hints: [null, "There are 3 readings, not 2.", "total = t keeps only the last reading."], why: "Add them all up, then divide by how many there are." },
    { src: ["letters = [\"a\", \"b\", \"c\"]", "# Goal: print the letters backwards: c, b, a"], a: 0, options: [["for i in range(len(letters) - 1, -1, -1):", "    print(letters[i])"], ["for i in range(len(letters), 0, -1):", "    print(letters[i])"], ["for i in range(len(letters) - 1, 0, -1):", "    print(letters[i])"]], hints: [null, "Starting at len(letters) is one past the end: IndexError.", "Stopping at 0 leaves out index 0, so a is missing."], why: "Start at the last index, count down, and stop at -1 so index 0 is included." }
  ] },
  b7: { kind: "PseudoCloze", data: [
    { goal: "Print every pet.", ps: ["SET pets TO [\"cat\", \"dog\", \"fish\"]", "FOR EACH {{pet|pets|0}} IN {{pets|pet|[]}}", "    PRINT pet", "END FOR"], py: ["pets = [\"cat\", \"dog\", \"fish\"]", "for pet in pets:", "    print(pet)"], why: "pet is each item, and pets is the list it comes from." },
    { goal: "Add up the list and display 9.", ps: ["SET total TO {{0|1|9}}", "FOR EACH n IN [2, 3, 4]", "    {{ADD n TO total|SET total TO n|ADD 1 TO total}}", "END FOR", "DISPLAY total"], py: ["total = 0", "for n in [2, 3, 4]:", "    total = total + n", "display.scroll(total)"], why: "Start at 0 and add each item: 2 + 3 + 4 = 9." },
    { goal: "Count the readings that are 25 or more (2).", ps: ["SET hot TO 0", "FOR EACH t IN [20, 25, 30]", "    IF t {{>=|>|<}} 25 THEN", "        ADD 1 TO hot", "    END IF", "END FOR", "DISPLAY hot"], py: ["hot = 0", "for t in [20, 25, 30]:", "    if t >= 25:", "        hot = hot + 1", "display.scroll(hot)"], why: ">= includes 25 itself." },
    { goal: "Make a list of the numbers bigger than 5: [8, 9].", ps: ["SET big TO {{[]|0|[5]}}", "FOR EACH n IN [3, 8, 9]", "    IF n > 5 THEN", "        {{ADD n TO THE END OF big|SET big TO n|ADD 5 TO THE END OF big}}", "    END IF", "END FOR", "PRINT big"], py: ["big = []", "for n in [3, 8, 9]:", "    if n > 5:", "        big.append(n)", "print(big)"], why: "Start with an empty list and append each number that passes the if." },
    { goal: "Find the smallest reading (17).", ps: ["SET low TO {{100|0|-1}}", "FOR EACH r IN [21, 17, 19]", "    IF r {{<|>|==}} low THEN", "        SET low TO r", "    END IF", "END FOR", "DISPLAY low"], py: ["low = 100", "for r in [21, 17, 19]:", "    if r < low:", "        low = r", "display.scroll(low)"], why: "Start higher than any reading, then keep anything lower." },
    { goal: "Print each number doubled: 2, 4, 6.", ps: ["FOR EACH n IN [1, 2, 3]", "    PRINT n {{*|+|-}} 2", "END FOR"], py: ["for n in [1, 2, 3]:", "    print(n * 2)"], why: "Doubling means multiplying by 2." },
    { goal: "Collect 4 temperature readings in a list.", ps: ["SET readings TO []", "REPEAT {{4|3|5}} TIMES", "    ADD the temperature TO THE END OF {{readings|temperature|the screen}}", "END REPEAT", "DISPLAY the length of readings"], py: ["readings = []", "for i in range(4):", "    readings.append(temperature())", "display.scroll(len(readings))"], why: "Each trip round appends one reading." },
    { goal: "Print the last item of the list (6).", ps: ["SET nums TO [4, 5, 6]", "PRINT nums[{{len(nums) - 1|len(nums)|1}}]"], py: ["nums = [4, 5, 6]", "print(nums[len(nums) - 1])"], why: "len(nums) - 1 is always the last index." },
    { goal: "Print each name with its number: 1 Ana, then 2 Sam.", ps: ["SET names TO [\"Ana\", \"Sam\"]", "FOR i FROM 0 TO {{1|2|0}}", "    PRINT i + {{1|0|2}} AND names[i]", "END FOR"], py: ["names = [\"Ana\", \"Sam\"]", "for i in range(0, 2):", "    print(i + 1, names[i])"], why: "The indexes are 0 and 1. Adding 1 numbers them from 1." },
    { goal: "Put Mo at the front of the queue.", ps: ["SET queue TO [\"Ana\", \"Sam\"]", "PUT \"Mo\" AT {{THE FRONT|THE END|INDEX 1}} OF queue", "PRINT queue"], py: ["queue = [\"Ana\", \"Sam\"]", "queue.insert(0, \"Mo\")", "print(queue)"], why: "The front is index 0: insert(0, \"Mo\")." },
    { goal: "Remove dog, then show how many pets are left (2).", ps: ["SET pets TO [\"cat\", \"dog\", \"fish\"]", "{{REMOVE|ADD|FIND}} \"dog\" FROM pets", "DISPLAY the length of pets"], py: ["pets = [\"cat\", \"dog\", \"fish\"]", "pets.remove(\"dog\")", "display.scroll(len(pets))"], why: "remove() takes dog out, leaving 2 pets." },
    { goal: "Change the second item to 99.", ps: ["SET nums TO [1, 2, 3]", "CHANGE the item at index {{1|2|0}} of nums TO 99", "PRINT nums"], py: ["nums = [1, 2, 3]", "nums[1] = 99", "print(nums)"], why: "The second item is index 1." },
    { goal: "Count how many times yes appears (2).", ps: ["SET count TO 0", "FOR EACH a IN [\"yes\", \"no\", \"yes\"]", "    IF a {{==|!=|>}} \"yes\" THEN", "        ADD {{1|a|2}} TO count", "    END IF", "END FOR", "DISPLAY count"], py: ["count = 0", "for a in [\"yes\", \"no\", \"yes\"]:", "    if a == \"yes\":", "        count = count + 1", "display.scroll(count)"], why: "Add 1 each time the answer equals \"yes\"." },
    { goal: "Print the total once, after the loop (6).", ps: ["SET total TO 0", "FOR EACH n IN [1, 2, 3]", "    ADD n TO total", "{{END FOR|PRINT total|END IF}}", "PRINT total"], py: ["total = 0", "for n in [1, 2, 3]:", "    total = total + n", "print(total)"], why: "END FOR closes the loop, so PRINT runs once." },
    { goal: "Add 1 to every reading in the list itself.", ps: ["SET temps TO [20, 21]", "FOR i FROM 0 TO {{1|2|0}}", "    SET temps[i] TO temps[i] {{+|-|*}} 1", "END FOR", "PRINT temps"], py: ["temps = [20, 21]", "for i in range(0, 2):", "    temps[i] = temps[i] + 1", "print(temps)"], why: "The indexes are 0 and 1, and each item gets 1 added." }
  ] },
  b5: { kind: "Quiz", data: [
    { code: 'for pet in ["cat", "dog"]:\n    print(pet)', ask: "How many lines are printed?", opts: ["1", "2", "3"], a: 1, why: "One line for each item in the list." },
    { code: "", ask: "Which line goes through every index of a list called temps?", opts: ["for i in range(len(temps)):", "for i in range(temps):", "for i in len(temps):"], a: 0, why: "len(temps) counts the items, and range() turns that into the indexes 0 … len - 1." },
    { code: 'temps = [21, 22]\nprint("Count: " + len(temps))', ask: "What happens?", opts: ["Count: 2", "TypeError", "Count: [21, 22]"], a: 1, why: "len() gives a number, so it needs str() before joining it to text. The slides point this out too." },
    { code: "nums = [1, 2, 3]\nfor n in nums:\n    n = n * 2\nprint(nums)", ask: "What is printed?", opts: ["[2, 4, 6]", "[1, 2, 3]", "An error"], a: 1, why: "n is a copy of each item. Changing n doesn't change the list." },
    { code: "total = 0\nfor n in [2, 4, 6]:\n    total = total + n\nprint(total)", ask: "What is printed?", opts: ["6", "12", "246"], a: 1, why: "2 + 4 + 6 = 12." },
    { code: "", ask: "In for i in range(0, len(temps)):, what is temps[i] the first time round?", opts: ["The first reading", "The last reading", "The number of readings"], a: 0, why: "i starts at 0, and temps[0] is the first reading." },
    { code: "readings = []\nfor i in range(4):\n    readings.append(i)\nprint(readings)", ask: "What is printed?", opts: ["[1, 2, 3, 4]", "[0, 1, 2, 3]", "[4]"], a: 1, why: "range(4) gives 0, 1, 2, 3, and each one is appended." },
    { code: 'words = ["a", "b", "c"]\nprint(words[len(words) - 1])', ask: "What is printed?", opts: ["a", "c", "An error"], a: 1, why: "len(words) - 1 is 2, the index of the last item." },
    { code: "nums = [2, 3]\nfor n in nums:\n    print(n * n)", ask: "What is printed (one per line)?", opts: ["4 9", "2 3", "6"], a: 0, why: "2 × 2 is 4 and 3 × 3 is 9." },
    { code: "", ask: "In for item in my_list:, what is item?", opts: ["The index of each value", "Each value in the list, one at a time", "The whole list"], a: 1, why: "The loop variable holds each item in turn." },
    { code: "count = 0\nfor x in [\"a\", \"b\", \"c\"]:\n    count = count + 1\nprint(count)", ask: "What is printed?", opts: ["3", "abc", "1"], a: 0, why: "1 is added for each of the 3 items." },
    { code: "nums = [5, 10]\nprint(len(nums) * 2)", ask: "What is printed?", opts: ["30", "[5, 10, 5, 10]", "4"], a: 2, why: "len(nums) is 2, and 2 * 2 is 4." },
    { code: "", ask: "Which loop goes through every index of nums?", opts: ["for i in nums:", "for i in range(len(nums)):", "for i in range(nums):"], a: 1, why: "range(len(nums)) gives 0 up to the last index." },
    { code: "total = 0\nfor n in []:\n    total = total + 1\nprint(total)", ask: "What is printed?", opts: ["0", "1", "An error"], a: 0, why: "An empty list means the loop body never runs." },
    { code: "words = [\"hi\", \"yo\"]\nfor w in words:\n    print(w + \"!\")", ask: "What is printed (one per line)?", opts: ["hi! yo!", "hiyo!", "['hi', 'yo']!"], a: 0, why: "The ! is joined to each word as it's printed." }
  ] },
  b6: { kind: "BugHunt", data: [
    { goal: "Print every pet.", symptom: "Prints cat, dog, fish, then:\nTraceback (most recent call last):\n  File \"main.py\", line 5, in <module>\nIndexError: list index out of range",
      lines: ["from microbit import *", "", 'pets = ["cat", "dog", "fish"]', "for i in range(len(pets) + 1):", "    print(pets[i])"],
      bug: "for i in range(len(pets) + 1):", fixes: ["for i in range(len(pets)):", "for i in range(1, len(pets) + 1):", "for i in range(len(pets) + 2):"], why: "range(len(pets)) already gives every index. + 1 goes one past the end.", out: [] },
    { goal: "Print every pet.", symptom: "Prints dog and fish. cat is missing.",
      lines: ["from microbit import *", "", 'pets = ["cat", "dog", "fish"]', "for i in range(1, len(pets)):", "    print(pets[i])"],
      bug: "for i in range(1, len(pets)):", fixes: ["for i in range(0, len(pets)):", "for i in range(1, len(pets) + 1):", "for i in range(2, len(pets)):"], why: "The first item is index 0, so the range has to start at 0.", out: [] },
    { goal: "Print every pet.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 5, in <module>\nTypeError: list indices must be integers, not str",
      lines: ["from microbit import *", "", 'pets = ["cat", "dog", "fish"]', "for pet in pets:", "    print(pets[pet])"],
      bug: "    print(pets[pet])", fixes: ["    print(pet)", "    print(pets)", "    print(pets[0])"], why: "pet is already the item. It isn't an index.", out: [] },
    { goal: "Print how many readings there are.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 4, in <module>\nTypeError: can't convert 'int' object to str implicitly",
      lines: ["from microbit import *", "", "temps = [21, 22, 24]", 'print("Readings: " + len(temps))'],
      bug: 'print("Readings: " + len(temps))', fixes: ['print("Readings: " + str(len(temps)))', 'print("Readings: " + len(str(temps)))', 'print("Readings: " + str(temps))'], why: "len() gives a number. Wrap it in str() to join it to text, as the slides show.", out: [] },
    { goal: "Add up the list and print 10.", symptom: "Prints 2",
      lines: ["from microbit import *", "", "nums = [3, 5, 2]", "total = 0", "for n in nums:", "    total = n", "print(total)"],
      bug: "    total = n", fixes: ["    total = total + n", "    total = n + n", "    n = total + n"], why: "total = n replaces the total each time. total + n adds to it.", out: [] },
    { goal: "Collect 3 readings.", symptom: "  File \"main.py\", line 5\nIndentationError: expected an indented block",
      lines: ["from microbit import *", "", "readings = []", "for i in range(3):", "readings.append(temperature())", "print(readings)"],
      bug: "readings.append(temperature())", fixes: ["    readings.append(temperature())", "readings.append(temperature()):", "readings.append(temperature)"], why: "The body of the for loop must be indented. Moving it isn't enough: it has to be indented under the for line.", out: [] },
    { goal: "Add a reading, then print how many there are (1).", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 5, in <module>\nTypeError: object of type 'NoneType' has no len()",
      lines: ["from microbit import *", "", "readings = []", "readings = readings.append(21)", "print(len(readings))"],
      bug: "readings = readings.append(21)", fixes: ["readings.append(21)", "readings = readings + 21", "readings = [].append(21)"], why: "append() changes the list itself and gives back None. Don't assign its result.", out: [] },
    { goal: "Print the total once, at the end (10).", symptom: "Prints 3, then 8, then 10",
      lines: ["from microbit import *", "", "nums = [3, 5, 2]", "total = 0", "for n in nums:", "    total = total + n", "    print(total)"],
      bug: "    print(total)", fixes: ["print(total)", "        print(total)", "    print(n)"], why: "Un-indent the print so it runs once, after the loop.", out: [] },
    { goal: "Print each pet in capitals.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 5, in <module>\nAttributeError: 'list' object has no attribute 'upper'", lines: ["from microbit import *", "", "pets = [\"cat\", \"dog\"]", "for pet in pets:", "    print(pets.upper())"], bug: "    print(pets.upper())", fixes: ["    print(pet.upper())", "    print(upper(pet))", "    print(pets.lower())"], why: "pet is each item. pets is the whole list, which has no upper().", out: [] },
    { goal: "Count the readings above 20 (2).", symptom: "Prints 3", lines: ["from microbit import *", "", "temps = [18, 22, 25]", "count = 0", "for t in temps:", "    if t > 10:", "        count += 1", "print(count)"], bug: "    if t > 10:", fixes: ["    if t > 20:", "    if t < 20:", "    if t > 25:"], why: "The condition has to match the goal: above 20.", out: [] },
    { goal: "Print each letter with its index: 0 a, then 1 b.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 5, in <module>\nTypeError: list indices must be integers, not str", lines: ["from microbit import *", "", "letters = [\"a\", \"b\"]", "for i in letters:", "    print(i, letters[i])"], bug: "for i in letters:", fixes: ["for i in range(len(letters)):", "for i in range(letters):", "for i in len(letters):"], why: "To get indexes, loop over range(len(letters)).", out: [] },
    { goal: "Build a list of the even numbers: [2, 4].", symptom: "Prints [1, 3]", lines: ["from microbit import *", "", "nums = [1, 2, 3, 4]", "evens = []", "for n in nums:", "    if n % 2 == 1:", "        evens.append(n)", "print(evens)"], bug: "    if n % 2 == 1:", fixes: ["    if n % 2 == 0:", "    if n % 2 == 2:", "    if n == 2:"], why: "Even numbers leave no remainder when divided by 2.", out: [] },
    { goal: "Add up the list and print 15.", symptom: "Traceback (most recent call last):\n  File \"main.py\", line 6, in <module>\nNameError: name 'total' isn't defined", lines: ["from microbit import *", "", "nums = [5, 10]", "totl = 0", "for n in nums:", "    total = total + n", "print(total)"], bug: "totl = 0", fixes: ["total = 0", "totl = total", "total = n"], why: "The name was misspelt, so total never got a starting value.", out: [] },
    { goal: "Print the average of the readings (22.0).", symptom: "Prints 33.0", lines: ["from microbit import *", "", "temps = [21, 22, 23]", "total = 0", "for t in temps:", "    total = total + t", "print(total / 2)"], bug: "print(total / 2)", fixes: ["print(total / len(temps))", "print(total / len(total))", "print(len(temps) / total)"], why: "Divide by how many readings there are, not by 2.", out: [] },
    { goal: "Say hi to every name.", symptom: "Only prints Hi Sam", lines: ["from microbit import *", "", "names = [\"Ana\", \"Sam\"]", "for name in names:", "    message = \"Hi \" + name", "print(message)"], bug: "print(message)", fixes: ["    print(message)", "        print(message)", "print(name)"], why: "print has to be indented to run every time round the loop.", out: [] }
  ] }
};

export const challenges = {
  a: [
    { title: "Create a list", level: "Starter", steps: ["Make a list called projects.", "Put three of your favourite micro:bit projects in it."],
      starter: "from microbit import *\n\nprojects = []\n", solution: "from microbit import *\n\nprojects = [\"Heart beat\", \"Dice\", \"Thermometer\"]\nprint(projects)",
      tip: "Class activity 10.6, part 1. Square brackets, items separated by commas." },
    { title: "Add a project", level: "Starter", steps: ["Start from your projects list.", "Add a new project with append().", "Print the list to check."],
      starter: "from microbit import *\n\nprojects = [\"Heart beat\", \"Dice\", \"Thermometer\"]\n", solution: "from microbit import *\n\nprojects = [\"Heart beat\", \"Dice\", \"Thermometer\"]\nprojects.append(\"Compass\")\nprint(projects)",
      tip: "Class activity 10.6, part 2. Try insert(0, …) to add one at the front instead." },
    { title: "Remove a project", level: "Core", steps: ["Remove one project with remove().", "Print the list and how many are left."],
      starter: "from microbit import *\n\nprojects = [\"Heart beat\", \"Dice\", \"Thermometer\"]\n", solution: "from microbit import *\n\nprojects = [\"Heart beat\", \"Dice\", \"Thermometer\"]\nprojects.remove(\"Dice\")\nprint(projects)\nprint(\"Projects left: \" + str(len(projects)))",
      tip: "Class activity 10.6, part 3. What happens if you remove something that isn't there?" },
    { title: "Print them all", level: "Core", steps: ["Loop through the list.", "Print each project on its own line, numbered from 1."],
      starter: "from microbit import *\n\nprojects = [\"Heart beat\", \"Dice\", \"Thermometer\"]\n", solution: "from microbit import *\n\nprojects = [\"Heart beat\", \"Dice\", \"Thermometer\"]\nfor i in range(0, len(projects)):\n    print(str(i + 1) + \": \" + projects[i])",
      tip: "Class activity 10.6, part 4. for project in projects: works too, but then you don't get the numbers." }
  ],
  b: [
    { title: "Temperature logger", level: "Starter", steps: ["Run the slides' logger program.", "Warm the micro:bit up (or use the simulator slider) until it reaches 25.", "Read the numbered readings in the serial pane."],
      starter: "from microbit import *\n\ntemperatures = []\ntemp = temperature()\nwhile temp < 25:\n    temperatures.append(temp)\n    sleep(1000)\n    temp = temperature()\n",
      solution: "from microbit import *\n\ntemperatures = []\ntemp = temperature()\nwhile temp < 25:\n    temperatures.append(temp)\n    sleep(1000)\n    temp = temperature()\n\nprint(\"Readings before 25 degrees: \" + str(len(temperatures)))\nfor i in range(0, len(temperatures)):\n    message = str((i+1)) + \":\" + str(temperatures[i])\n    print(message)",
      tip: "On a real board, hold the micro:bit in your hand to warm it up." },
    { title: "Button tally", level: "Core", steps: ["Each press of A appends the current temperature to a list.", "Pressing B scrolls how many readings you have."],
      starter: "from microbit import *\n\nreadings = []\n\nwhile True:\n    pass\n",
      solution: "from microbit import *\n\nreadings = []\n\nwhile True:\n    if button_a.was_pressed():\n        readings.append(temperature())\n        display.show(Image.YES)\n    if button_b.was_pressed():\n        display.scroll(len(readings))",
      tip: "was_pressed() counts each press once." },
    { title: "Shopping list", level: "Core", steps: ["Keep asking for items with input().", "Stop when the user types done.", "Then print the whole list, one item per line."],
      starter: "from microbit import *\n\nshopping = []\nitem = input(\"Item: \")\n",
      solution: "from microbit import *\n\nshopping = []\nitem = input(\"Item: \")\nwhile item != \"done\":\n    shopping.append(item)\n    item = input(\"Item: \")\n\nfor thing in shopping:\n    print(thing)",
      tip: "A while loop, because you don't know how many items there will be." },
    { title: "Average reading", level: "Stretch", steps: ["Take 5 temperature readings into a list.", "Add them up with a loop.", "Print the average: total / len(readings)."],
      starter: "from microbit import *\n\nreadings = []\nfor i in range(5):\n    readings.append(temperature())\n    sleep(500)\n",
      solution: "from microbit import *\n\nreadings = []\nfor i in range(5):\n    readings.append(temperature())\n    sleep(500)\n\ntotal = 0\nfor r in readings:\n    total = total + r\nprint(\"Average: \" + str(total / len(readings)))",
      tip: "/ always gives a float, so the average shows a decimal point." }
  ]
};
