// Rounds and questions for the practice-lab one-off activities, copied from the original page.

/* v1: predict, then trace. steps: the line run, variables it sets, and what it scrolls. */
export const V1 = [
  { lines: ["from microbit import *", "", "score = 4", "bonus = 2", "total = score + bonus", "score = 10", "display.scroll(total)"],
      steps: [{ l: 1 }, { l: 3, set: { score: "4" } }, { l: 4, set: { bonus: "2" } }, { l: 5, set: { total: "6" } }, { l: 6, set: { score: "10" } }, { l: 7, scroll: "6" }],
      answer: "6", why: "<code>total</code> was worked out on line 5, while <code>score</code> was still 4. Changing <code>score</code> on line 6 does not go back and update <code>total</code>." },
    { lines: ["from microbit import *", "", "lives = 3", "lives = lives - 1", "lives = lives - 1", "display.scroll(lives)"],
      steps: [{ l: 1 }, { l: 3, set: { lives: "3" } }, { l: 4, set: { lives: "2" } }, { l: 5, set: { lives: "1" } }, { l: 6, scroll: "1" }],
      answer: "1", why: "<code>lives = lives - 1</code> reads the current value, takes 1 away, and puts the result back in the same box. It happens twice: 3 → 2 → 1." },
    { lines: ["from microbit import *", "", 'name = "Sam"', 'greeting = "Hi " + name', "display.scroll(greeting)"],
      steps: [{ l: 1 }, { l: 3, set: { name: '"Sam"' } }, { l: 4, set: { greeting: '"Hi Sam"' } }, { l: 5, scroll: "Hi Sam" }],
      answer: "hi sam", why: 'With strings, <code>+</code> joins them together. The space inside <code>"Hi "</code> keeps the two words apart.' },
    { lines: ["from microbit import *", "", "width = 4", "height = 3", "area = width * height", "display.scroll(area)"],
      steps: [{ l: 1 }, { l: 3, set: { width: "4" } }, { l: 4, set: { height: "3" } }, { l: 5, set: { area: "12" } }, { l: 6, scroll: "12" }],
      answer: "12", why: "<code>*</code> means multiply in Python, so 4 * 3 = 12." },
    { lines: ["from microbit import *", "", "a = 5", "b = 8", "a = b", "b = 2", "display.scroll(a)"],
      steps: [{ l: 1 }, { l: 3, set: { a: "5" } }, { l: 4, set: { b: "8" } }, { l: 5, set: { a: "8" } }, { l: 6, set: { b: "2" } }, { l: 7, scroll: "8" }],
      answer: "8", why: "<code>a = b</code> copies the value b holds at that moment (8) into a. Changing b afterwards doesn't change a." },
    { lines: ["from microbit import *", "", "x = 7", "x = x * 2", "x = x - 4", "display.scroll(x)"],
      steps: [{ l: 1 }, { l: 3, set: { x: "7" } }, { l: 4, set: { x: "14" } }, { l: 5, set: { x: "10" } }, { l: 6, scroll: "10" }],
      answer: "10", why: "Each line uses the value from the line before: 7 → 14 → 10." },
    { lines: ["from microbit import *", "", "seconds = 2", "wait_time = seconds * 1000", "seconds = 5", "display.scroll(wait_time)"],
      steps: [{ l: 1 }, { l: 3, set: { seconds: "2" } }, { l: 4, set: { wait_time: "2000" } }, { l: 5, set: { seconds: "5" } }, { l: 6, scroll: "2000" }],
      answer: "2000", why: "<code>wait_time</code> was calculated when seconds was 2. Setting seconds to 5 later doesn't recalculate it." },
  { lines: ["from microbit import *", "", "a = 3", "b = a + 4", "a = 10", "display.scroll(b)"], steps: [{ l: 1 }, { l: 3, set: { a: "3" } }, { l: 4, set: { b: "7" } }, { l: 5, set: { a: "10" } }, { l: 6, scroll: "7" }], answer: "7", why: "<code>b</code> was worked out on line 4, while <code>a</code> was 3. Changing <code>a</code> afterwards doesn't change <code>b</code>." },
  { lines: ["from microbit import *", "", "score = 0", "score = score + 5", "score = score + 5", "display.scroll(score)"], steps: [{ l: 1 }, { l: 3, set: { score: "0" } }, { l: 4, set: { score: "5" } }, { l: 5, set: { score: "10" } }, { l: 6, scroll: "10" }], answer: "10", why: "Each line adds 5 to the current value: 0 → 5 → 10." },
  { lines: ["from microbit import *", "", "word = \"bit\"", "word = \"micro\" + word", "display.scroll(word)"], steps: [{ l: 1 }, { l: 3, set: { word: "\"bit\"" } }, { l: 4, set: { word: "\"microbit\"" } }, { l: 5, scroll: "microbit" }], answer: "microbit", why: "<code>+</code> joins the text, with \"micro\" in front: microbit." },
  { lines: ["from microbit import *", "", "x = 20", "y = x - 8", "x = y * 2", "display.scroll(x)"], steps: [{ l: 1 }, { l: 3, set: { x: "20" } }, { l: 4, set: { y: "12" } }, { l: 5, set: { x: "24" } }, { l: 6, scroll: "24" }], answer: "24", why: "y is 12, then x becomes 12 * 2 = 24." },
  { lines: ["from microbit import *", "", "first = \"Hi\"", "second = first", "first = \"Bye\"", "display.scroll(second)"], steps: [{ l: 1 }, { l: 3, set: { first: "\"Hi\"" } }, { l: 4, set: { second: "\"Hi\"" } }, { l: 5, set: { first: "\"Bye\"" } }, { l: 6, scroll: "Hi" }], answer: "Hi", why: "<code>second = first</code> copied \"Hi\". Changing first later leaves second alone." },
  { lines: ["from microbit import *", "", "temp = 18", "temp = temp + 3", "temp = temp - 1", "display.scroll(temp)"], steps: [{ l: 1 }, { l: 3, set: { temp: "18" } }, { l: 4, set: { temp: "21" } }, { l: 5, set: { temp: "20" } }, { l: 6, scroll: "20" }], answer: "20", why: "18 → 21 → 20. Each line uses the value from the line before." },
  { lines: ["from microbit import *", "", "side = 2", "volume = side * side * side", "display.scroll(volume)"], steps: [{ l: 1 }, { l: 3, set: { side: "2" } }, { l: 4, set: { volume: "8" } }, { l: 5, scroll: "8" }], answer: "8", why: "2 * 2 * 2 = 8." },
  { lines: ["from microbit import *", "", "name = \"Ana\"", "message = name + \"!\"", "name = \"Sam\"", "display.scroll(message)"], steps: [{ l: 1 }, { l: 3, set: { name: "\"Ana\"" } }, { l: 4, set: { message: "\"Ana!\"" } }, { l: 5, set: { name: "\"Sam\"" } }, { l: 6, scroll: "Ana!" }], answer: "Ana!", why: "message was built while name was \"Ana\". Changing name later doesn't rebuild it." }
];

/* v3: naming quiz (same shape as the Quiz kind) */
export const V3 = [
  { code: "??? = 2000\nsleep(???)", ask: "A pause length in milliseconds", opts: ["x", "wait_time", "number"], a: 1, why: "wait_time says what the value is for. x and number could be anything." },
    { code: "??? = Image.HEART\ndisplay.show(???)", ask: "The picture to show", opts: ["heart_image", "a", "thing"], a: 0, why: "heart_image tells the reader exactly what is in the box." },
    { code: "??? = length_1 + length_2\ndisplay.scroll(???)", ask: "Two lengths added together", opts: ["t", "length_3", "total_length"], a: 2, why: "total_length explains the value. length_3 works, but sounds like a third measurement." },
    { code: "??? = 0", ask: "Which is a valid Python variable name?", opts: ["2nd_score", "second score", "second_score"], a: 2, why: "Names can't start with a digit or contain spaces. Use underscores to join words." },
    { code: "??? = 0\n# add 1 every time button A is pressed", ask: "Counts how many times A was pressed", opts: ["press_count", "p", "button"], a: 0, why: "press_count says what is being counted. button sounds like the button itself." },
    { code: '??? = "Ana"\ndisplay.scroll(???)', ask: "The player's name", opts: ["string", "player_name", "n"], a: 1, why: "player_name describes the value. string only says what type it is." },
    { code: "??? = 100", ask: "Which name follows Python style?", opts: ["HighScore", "high_score", "highscore!"], a: 1, why: "Python uses lowercase words joined by underscores (snake_case). ! isn't allowed in a name at all." },
    { code: "??? = 3", ask: "Which can't be used as a variable name?", opts: ["whale", "total", "while"], a: 2, why: "while is a Python keyword. Keywords like while, def, if and return are reserved." },
  { code: "??? = 21\ndisplay.scroll(???)", ask: "The temperature in degrees", opts: ["t", "temperature", "number21"], a: 1, why: "temperature says exactly what the number means." },
  { code: "??? = 0", ask: "Which is a valid variable name?", opts: ["my-score", "my score", "my_score"], a: 2, why: "Dashes and spaces aren't allowed. Join words with an underscore." },
  { code: "??? = Image.ARROW_N\ndisplay.show(???)", ask: "The arrow that points up", opts: ["up_arrow", "image", "arrow2"], a: 0, why: "up_arrow tells the reader which picture it is." },
  { code: "??? = 5", ask: "Which can't be used as a variable name?", opts: ["define", "def", "defs"], a: 1, why: "def is a Python keyword, used to define functions." },
  { code: "??? = 3\n# take one away when the player is hit", ask: "How many lives the player has left", opts: ["l", "lives_left", "three"], a: 1, why: "lives_left describes the value, and it still makes sense when the value changes." },
  { code: "??? = 500\nsleep(???)", ask: "Which name follows Python style?", opts: ["delayTime", "delay_time", "Delay Time"], a: 1, why: "Python uses lowercase words joined by underscores: snake_case." },
  { code: "??? = \"Room 12\"\ndisplay.scroll(???)", ask: "The name of the room", opts: ["text", "room_name", "r"], a: 1, why: "room_name says what the text is. text only says what type it is." }
];

/* f1: follow the calls. F: each function's def line and body ops; main: the top-level calls. */
const BEAT = ["def beat():", "    display.show(Image.HEART)", "    sleep(300)", "    display.clear()", "    sleep(300)", ""];
const beatF = { def: 3, body: [[4, "show", "HEART"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] };
export const F1 = [
  { lines: ["from microbit import *", ""].concat(BEAT, ["def double_beat():", "    beat()", "    beat()", "", "double_beat()", "beat()", "double_beat()"]),
      F: { beat: beatF, double_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"]] } },
      main: [[13, "call", "double_beat"], [14, "call", "beat"], [15, "call", "double_beat"]],
      answer: 5, why: "<code>double_beat()</code> calls <code>beat()</code> twice, so: 2 (first double_beat) + 1 (beat) + 2 (second double_beat) = 5." },
    { lines: ["from microbit import *", "", "def blink(icon):", "    display.show(icon)", "    sleep(300)", "    display.clear()", "    sleep(300)", "",
        "def greet():", "    blink(Image.HAPPY)", "    blink(Image.HEART)", "", "greet()", "blink(Image.HEART)", "greet()"],
      F: { blink: { def: 3, body: [[4, "show", "$icon"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] },
           greet: { def: 9, body: [[10, "call", "blink", "HAPPY"], [11, "call", "blink", "HEART"]] } },
      main: [[13, "call", "greet"], [14, "call", "blink", "HEART"], [15, "call", "greet"]],
      answer: 3, why: "<code>blink</code> shows whatever <code>icon</code> it is given. Each <code>greet()</code> shows one HAPPY and one HEART, so: 1 + 1 + 1 = 3 hearts." },
    { lines: ["from microbit import *", ""].concat(BEAT, ["def double_beat():", "    beat()", "    beat()", "", "def big_beat():", "    double_beat()", "    double_beat()", "", "big_beat()", "double_beat()"]),
      F: { beat: beatF, double_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"]] }, big_beat: { def: 13, body: [[14, "call", "double_beat"], [15, "call", "double_beat"]] } },
      main: [[17, "call", "big_beat"], [18, "call", "double_beat"]],
      answer: 6, why: "<code>big_beat()</code> calls <code>double_beat()</code> twice, which is 2 × 2 = 4 hearts. Then <code>double_beat()</code> adds 2 more: 4 + 2 = 6." },
  { lines: ["from microbit import *", "", "def beat():", "    display.show(Image.HEART)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def triple_beat():", "    beat()", "    beat()", "    beat()", "", "triple_beat()", "beat()"], F: { beat: { def: 3, body: [[4, "show", "HEART"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, triple_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"], [12, "call", "beat"]] } }, main: [[14, "call", "triple_beat"], [15, "call", "beat"]], answer: 4, why: "<code>triple_beat()</code> calls <code>beat()</code> three times, then <code>beat()</code> adds one more: 3 + 1 = 4." },
  { lines: ["from microbit import *", "", "def beat():", "    display.show(Image.HEART)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def double_beat():", "    beat()", "    beat()", "", "double_beat()", "double_beat()", "double_beat()"], F: { beat: { def: 3, body: [[4, "show", "HEART"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, double_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"]] } }, main: [[13, "call", "double_beat"], [14, "call", "double_beat"], [15, "call", "double_beat"]], answer: 6, why: "Each <code>double_beat()</code> gives 2 hearts, and it's called 3 times: 3 × 2 = 6." },
  { lines: ["from microbit import *", "", "def blink(icon):", "    display.show(icon)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def smile_twice():", "    blink(Image.HAPPY)", "    blink(Image.HAPPY)", "", "smile_twice()", "blink(Image.HEART)"], F: { blink: { def: 3, body: [[4, "show", "$icon"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, smile_twice: { def: 9, body: [[10, "call", "blink", "HAPPY"], [11, "call", "blink", "HAPPY"]] } }, main: [[13, "call", "smile_twice"], [14, "call", "blink", "HEART"]], answer: 1, why: "<code>smile_twice()</code> only shows HAPPY. The single <code>blink(Image.HEART)</code> is the only heart: 1." },
  { lines: ["from microbit import *", "", "def blink(icon):", "    display.show(icon)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def mix():", "    blink(Image.HEART)", "    blink(Image.SAD)", "    blink(Image.HEART)", "", "mix()", "mix()"], F: { blink: { def: 3, body: [[4, "show", "$icon"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, mix: { def: 9, body: [[10, "call", "blink", "HEART"], [11, "call", "blink", "SAD"], [12, "call", "blink", "HEART"]] } }, main: [[14, "call", "mix"], [15, "call", "mix"]], answer: 4, why: "Each <code>mix()</code> shows 2 hearts and 1 SAD. Called twice: 2 × 2 = 4." },
  { lines: ["from microbit import *", "", "def beat():", "    display.show(Image.HEART)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def double_beat():", "    beat()", "    beat()", "", "beat()"], F: { beat: { def: 3, body: [[4, "show", "HEART"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, double_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"]] } }, main: [[13, "call", "beat"]], answer: 1, why: "<code>double_beat</code> is defined but never called. Only <code>beat()</code> runs: 1." },
  { lines: ["from microbit import *", "", "def beat():", "    display.show(Image.HEART)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def double_beat():", "    beat()", "    beat()", "", "def quad_beat():", "    double_beat()", "    double_beat()", "", "quad_beat()"], F: { beat: { def: 3, body: [[4, "show", "HEART"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, double_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"]] }, quad_beat: { def: 13, body: [[14, "call", "double_beat"], [15, "call", "double_beat"]] } }, main: [[17, "call", "quad_beat"]], answer: 4, why: "<code>quad_beat()</code> calls <code>double_beat()</code> twice, which calls <code>beat()</code> twice each: 2 × 2 = 4." },
  { lines: ["from microbit import *", "", "def blink(icon):", "    display.show(icon)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def greet():", "    blink(Image.HAPPY)", "    blink(Image.HEART)", "", "greet()", "greet()", "greet()"], F: { blink: { def: 3, body: [[4, "show", "$icon"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, greet: { def: 9, body: [[10, "call", "blink", "HAPPY"], [11, "call", "blink", "HEART"]] } }, main: [[13, "call", "greet"], [14, "call", "greet"], [15, "call", "greet"]], answer: 3, why: "Each <code>greet()</code> shows one HEART. Three calls: 3." },
  { lines: ["from microbit import *", "", "def beat():", "    display.show(Image.HEART)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def double_beat():", "    beat()", "    beat()", "", "beat()", "double_beat()", "beat()"], F: { beat: { def: 3, body: [[4, "show", "HEART"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, double_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"]] } }, main: [[13, "call", "beat"], [14, "call", "double_beat"], [15, "call", "beat"]], answer: 4, why: "1 + 2 + 1 = 4." },
  { lines: ["from microbit import *", "", "def blink(icon):", "    display.show(icon)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def sad_face():", "    blink(Image.SAD)", "", "sad_face()", "sad_face()"], F: { blink: { def: 3, body: [[4, "show", "$icon"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, sad_face: { def: 9, body: [[10, "call", "blink", "SAD"]] } }, main: [[12, "call", "sad_face"], [13, "call", "sad_face"]], answer: 0, why: "<code>sad_face()</code> only shows SAD, so no hearts at all: 0." },
  { lines: ["from microbit import *", "", "def beat():", "    display.show(Image.HEART)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def double_beat():", "    beat()", "    beat()", "", "def big_beat():", "    double_beat()", "    beat()", "", "big_beat()", "big_beat()"], F: { beat: { def: 3, body: [[4, "show", "HEART"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, double_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"]] }, big_beat: { def: 13, body: [[14, "call", "double_beat"], [15, "call", "beat"]] } }, main: [[17, "call", "big_beat"], [18, "call", "big_beat"]], answer: 6, why: "Each <code>big_beat()</code> is 2 + 1 = 3 hearts. Twice: 6." },
  { lines: ["from microbit import *", "", "def blink(icon):", "    display.show(icon)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def hearts():", "    blink(Image.HEART)", "    blink(Image.HEART)", "", "hearts()", "blink(Image.YES)", "hearts()"], F: { blink: { def: 3, body: [[4, "show", "$icon"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, hearts: { def: 9, body: [[10, "call", "blink", "HEART"], [11, "call", "blink", "HEART"]] } }, main: [[13, "call", "hearts"], [14, "call", "blink", "YES"], [15, "call", "hearts"]], answer: 4, why: "Each <code>hearts()</code> shows 2. <code>blink(Image.YES)</code> adds none: 2 + 0 + 2 = 4." },
  { lines: ["from microbit import *", "", "def beat():", "    display.show(Image.HEART)", "    sleep(300)", "    display.clear()", "    sleep(300)", "", "def triple_beat():", "    beat()", "    beat()", "    beat()", "", "triple_beat()", "triple_beat()"], F: { beat: { def: 3, body: [[4, "show", "HEART"], [5, "sleep", 300], [6, "clear"], [7, "sleep", 300]] }, triple_beat: { def: 9, body: [[10, "call", "beat"], [11, "call", "beat"], [12, "call", "beat"]] } }, main: [[14, "call", "triple_beat"], [15, "call", "triple_beat"]], answer: 6, why: "Two calls of 3 hearts each: 6." }
];

/* f3: what comes back? Each maker builds a random call; ret is the return line to highlight. */
export const F3_DEFS = ["from microbit import *", "", "def double(number):", "    return number * 2", "", "def add_nums(a, b):", "    return a + b", "", "def is_even(number):", "    return number % 2 == 0", "",
    "def area(width, height):", "    return width * height", "", "def is_big(number):", "    return number > 10", ""];
export const F3_GOAL = 15;
export const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const F3_MAKERS = [
  () => { const n = rnd(3, 15); return { call: `double(${n})`, ans: String(n * 2), ret: 4, why: `${n} * 2 = ${n * 2}` }; },
    () => { const a = rnd(2, 20), b = rnd(2, 20); return { call: `add_nums(${a}, ${b})`, ans: String(a + b), ret: 7, why: `a is ${a}, b is ${b}, so a + b = ${a + b}` }; },
    () => { const n = rnd(3, 21); const e = n % 2 === 0; return { call: `is_even(${n})`, ans: e ? "true" : "false", show: e ? "True" : "False", ret: 10, why: `${n} % 2 is ${n % 2}, and ${n % 2} == 0 is ${e ? "True" : "False"}` }; },
    () => { const n = rnd(2, 6); return { call: `double(add_nums(${n}, 1))`, ans: String((n + 1) * 2), ret: 4, why: `The inner call runs first: add_nums(${n}, 1) returns ${n + 1}, then double(${n + 1}) returns ${(n + 1) * 2}` }; },
    () => { const w = rnd(2, 9), h = rnd(2, 9); return { call: `area(${w}, ${h})`, ans: String(w * h), ret: 13, why: `width is ${w}, height is ${h}, so width * height = ${w * h}` }; },
    () => { const n = rnd(5, 16); const b = n > 10; return { call: `is_big(${n})`, ans: b ? "true" : "false", show: b ? "True" : "False", ret: 16, why: `${n} > 10 is ${b ? "True" : "False"}${n === 10 ? " (10 is not bigger than 10)" : ""}` }; },
    () => { const n = rnd(2, 8); return { call: `add_nums(double(${n}), 3)`, ans: String(n * 2 + 3), ret: 7, why: `double(${n}) runs first and returns ${n * 2}, then add_nums(${n * 2}, 3) returns ${n * 2 + 3}` }; },
    () => { const w = rnd(2, 5); return { call: `is_even(area(${w}, 3))`, ans: (w * 3) % 2 === 0 ? "true" : "false", show: (w * 3) % 2 === 0 ? "True" : "False", ret: 10, why: `area(${w}, 3) returns ${w * 3}, and ${w * 3} % 2 is ${(w * 3) % 2}, so is_even returns ${(w * 3) % 2 === 0 ? "True" : "False"}` }; },
    () => { const n = rnd(2, 6); return { call: `area(double(${n}), 2)`, ans: String(n * 4), ret: 13, why: `double(${n}) returns ${n * 2}, then area(${n * 2}, 2) returns ${n * 4}` }; },
    () => { const a = rnd(2, 9), b = rnd(2, 9); const big = a + b > 10; return { call: `is_big(add_nums(${a}, ${b}))`, ans: big ? "true" : "false", show: big ? "True" : "False", ret: 16, why: `add_nums(${a}, ${b}) returns ${a + b}, and ${a + b} > 10 is ${big ? "True" : "False"}` }; },
    () => { const n = rnd(2, 9); return { call: `double(double(${n}))`, ans: String(n * 4), ret: 4, why: `The inner double(${n}) returns ${n * 2}, then double(${n * 2}) returns ${n * 4}` }; },
    () => { const a = rnd(2, 9), b = rnd(2, 9); const e = (a + b) % 2 === 0; return { call: `is_even(add_nums(${a}, ${b}))`, ans: e ? "true" : "false", show: e ? "True" : "False", ret: 10, why: `add_nums(${a}, ${b}) returns ${a + b}, and ${a + b} % 2 is ${(a + b) % 2}, so is_even returns ${e ? "True" : "False"}` }; },
    () => { const w = rnd(2, 6), h = rnd(2, 6); return { call: `add_nums(area(${w}, ${h}), 1)`, ans: String(w * h + 1), ret: 7, why: `area(${w}, ${h}) returns ${w * h}, then add_nums(${w * h}, 1) returns ${w * h + 1}` }; },
    () => { const n = rnd(3, 8); const big = n * 2 > 10; return { call: `is_big(double(${n}))`, ans: big ? "true" : "false", show: big ? "True" : "False", ret: 16, why: `double(${n}) returns ${n * 2}, and ${n * 2} > 10 is ${big ? "True" : "False"}` }; },
    () => { const w = rnd(2, 9); return { call: `area(${w}, add_nums(1, 1))`, ans: String(w * 2), ret: 13, why: `add_nums(1, 1) returns 2, then area(${w}, 2) returns ${w * 2}` }; }
];

/* f4: Parsons puzzles. traps maps each trap line to why it is wrong. */
export const F4 = [
  { task: "Build a program that defines <code>double</code>, uses it to double 4, and scrolls the result (8).",
      sol: ["def double(number):", "    return number * 2", "result = double(4)", "display.scroll(result)"],
      traps: { "    print(number * 2)": "<code>print()</code> only writes to the serial pane. It doesn't send a value back, so <code>result</code> would be <code>None</code>.",
               "def double():": "This version has no parameter, so there's nowhere for the 4 to go." },
      out: ["8"] },
    { task: 'Build a program with a <code>show_message</code> function, then use it to scroll "Hi" and then "Bye".',
      sol: ["def show_message(message):", "    display.scroll(message)", 'show_message("Hi")', 'show_message("Bye")'],
      traps: { "display.scroll(message)": "Without the indent, this line is outside the function. It would run straight away, before <code>message</code> exists.",
               "def show_message:": "A function definition always needs brackets after the name, even with no parameters." },
      out: ["Hi", "Bye"] },
    { task: "Build a program that defines <code>add_nums</code>, uses it to add 5 and 13, and scrolls the total (18).",
      sol: ["def add_nums(a, b):", "    return a + b", "total = add_nums(5, 13)", "display.scroll(total)"],
      traps: { "    return a - b": "That subtracts. 5 - 13 would give -8, not 18.",
               "total = add_nums(5)": "<code>add_nums</code> has two parameters, so it needs two values: one for a and one for b." },
      out: ["18"] },
    { task: "Build a program with a <code>show_heart</code> function that shows a heart for 1 second and then clears the screen. Call it twice.",
      sol: ["def show_heart():", "    display.show(Image.HEART)", "    sleep(1000)", "    display.clear()", "show_heart()", "show_heart()"],
      traps: { "    sleep(1)": "<code>sleep()</code> takes milliseconds. <code>sleep(1)</code> waits 1 ms, far too short to see the heart.",
               "show_heart": "Without the brackets the function is named but never called, so nothing happens." },
      out: [{ img: "HEART", ms: 1000 }, { img: "HEART", ms: 1000 }] },
  { task: "Build a program that defines <code>triple</code>, uses it on 5, and scrolls the answer (15).", sol: ["def triple(n):", "    return n * 3", "answer = triple(5)", "display.scroll(answer)"], traps: { "    return n + 3": "That adds 3. Tripling means multiplying by 3.", "answer = triple()": "<code>triple</code> needs a value to work on." }, out: ["15"] },
  { task: "Build a <code>greet</code> function, then use it to greet Ana and then Sam.", sol: ["def greet(name):", "    display.scroll(\"Hi \" + name)", "greet(\"Ana\")", "greet(\"Sam\")"], traps: { "    display.scroll(\"Hi name\")": "In quotes, name is just the word. Join the variable on with +.", "greet(Ana)": "Text needs quotes: \"Ana\"." }, out: ["Hi Ana", "Hi Sam"] },
  { task: "Build a <code>flash_smile</code> function that shows HAPPY for half a second and clears it. Call it once.", sol: ["def flash_smile():", "    display.show(Image.HAPPY)", "    sleep(500)", "    display.clear()", "flash_smile()"], traps: { "    sleep(0.5)": "<code>sleep()</code> takes milliseconds. Half a second is 500.", flash_smile: "Without brackets the function isn't called." }, out: [{ img: "HAPPY", ms: 500 }] },
  { task: "Build a <code>square</code> function and print the square of 4 (16).", sol: ["def square(n):", "    return n * n", "print(square(4))"], traps: { "    return n * 2": "That doubles. Squaring multiplies n by itself.", "print(square)": "The function has to be called with a value: square(4)." }, out: [] },
  { task: "Build an <code>is_positive</code> function, and show YES if 7 is positive.", sol: ["def is_positive(n):", "    return n > 0", "if is_positive(7):", "    display.show(Image.YES)"], traps: { "    return n < 0": "That checks for negative numbers.", "if is_positive:": "Call the function with a value: is_positive(7)." }, out: [{ img: "YES", ms: 1200 }] },
  { task: "Build <code>take_away</code> and scroll 10 take away 4 (6).", sol: ["def take_away(a, b):", "    return a - b", "result = take_away(10, 4)", "display.scroll(result)"], traps: { "result = take_away(4, 10)": "The order matters: that's 4 - 10, which is -6.", "    return b - a": "That subtracts the wrong way round." }, out: ["6"] },
  { task: "Build <code>show_number</code>, then use it to show 3, 2 and 1.", sol: ["def show_number(n):", "    display.show(n)", "    sleep(500)", "show_number(3)", "show_number(2)", "show_number(1)"], traps: { "show_number()": "show_number needs the number to show.", "    display.show(\"n\")": "In quotes it would show the letter n." }, out: ["3", "2", "1"] },
  { task: "Build an <code>average</code> function and print the average of 4 and 8 (6.0).", sol: ["def average(a, b):", "    return (a + b) / 2", "print(average(4, 8))"], traps: { "    return a + b / 2": "Without brackets, only b is halved: 4 + 4 = 8.0.", "print(average(4))": "average has two parameters, so it needs two values." }, out: [] },
  { task: "Build <code>make_message</code>, which gives back \"Hello \" and a name. Scroll it for Ana.", sol: ["def make_message(name):", "    return \"Hello \" + name", "message = make_message(\"Ana\")", "display.scroll(message)"], traps: { "    print(\"Hello \" + name)": "print() doesn't give the value back, so message would be None.", "message = make_message": "Call it with brackets and a name." }, out: ["Hello Ana"] },
  { task: "Build <code>show_score</code>, which scrolls \"Score: \" and the score. Use it for 7.", sol: ["def show_score(score):", "    display.scroll(\"Score: \" + str(score))", "show_score(7)"], traps: { "    display.scroll(\"Score: \" + score)": "score is a number: convert it with str() first.", "show_score(\"score\")": "That passes the word score, not the number 7." }, out: ["Score: 7"] },
  { task: "Build <code>is_even</code> and print whether 6 is even (True).", sol: ["def is_even(n):", "    return n % 2 == 0", "print(is_even(6))"], traps: { "    return n % 2 == 1": "That's True for odd numbers.", "def is_even():": "The function needs a parameter to receive the number." }, out: [] }
];

/* e1: inside or outside? ind = starting indent, tog = [low, high] if the student can change it, target = the correct indent */
const L = (t, ind, tog, target) => ({ t, ind, tog, target: target === undefined ? ind : target });
export const E1 = [
  { goal: "Make HAPPY and SAD take turns forever.",
      hint: "Everything that should repeat must be indented under while True:.",
      lines: [L("while True:", 0), L("display.show(Image.HAPPY)", 1, [0, 1], 1), L("sleep(1000)", 1, [0, 1], 1), L("display.show(Image.SAD)", 0, [0, 1], 1), L("sleep(1000)", 0, [0, 1], 1)] },
    { goal: 'Scroll "Hello" forever, with a half-second pause after each one.',
      hint: "The pause has to be inside the loop too, or it never happens.",
      lines: [L("while True:", 0), L('display.scroll("Hello")', 1, [0, 1], 1), L("sleep(500)", 0, [0, 1], 1)] },
    { goal: "Flash the heart on and off, half a second each.",
      hint: "Watch the display: the heart is cleared, then shown again straight away. Which wait never happens?",
      lines: [L("while True:", 0), L("display.show(Image.HEART)", 1, [0, 1], 1), L("sleep(500)", 1, [0, 1], 1), L("display.clear()", 1, [0, 1], 1), L("sleep(500)", 0, [0, 1], 1)] },
    { goal: "Show the up, right and down arrows in turn, forever.",
      hint: "Every line of the loop body needs the same indent. Read the error to see which line Python didn't expect.",
      lines: [L("while True:", 0), L("display.show(Image.ARROW_N)", 1, [0, 1], 1), L("sleep(400)", 0, [0, 1], 1), L("display.show(Image.ARROW_E)", 1, [0, 1], 1), L("sleep(400)", 1, [0, 1], 1), L("display.show(Image.ARROW_S)", 0, [0, 1], 1), L("sleep(400)", 0, [0, 1], 1)] },
    { goal: 'Scroll "Go" once at the start, then flash the heart forever.',
      hint: '"Go" should run once, so it goes before the loop with no indent. The heart lines repeat, so they go inside.',
      lines: [L('display.scroll("Go")', 1, [0, 1], 0), L("while True:", 0), L("display.show(Image.HEART)", 1, [0, 1], 1), L("sleep(400)", 1, [0, 1], 1), L("display.clear()", 0, [0, 1], 1), L("sleep(400)", 0, [0, 1], 1)] },
    { goal: "Show 1, 2, 3, then stop the loop and show YES once.",
      hint: "break belongs to the if, so it needs two levels of indent. YES should happen after the loop, so it needs none.",
      lines: [L("count = 0", 0), L("while True:", 0), L("count = count + 1", 1), L("display.show(count)", 1, [0, 1], 1), L("sleep(500)", 1, [0, 1], 1), L("if count == 3:", 1), L("break", 1, [1, 2], 2), L("display.show(Image.YES)", 1, [0, 1], 0)] },
    { goal: 'Flash YES three times, then scroll "Done" once.',
      hint: 'All four flash lines repeat, so they all go inside the loop. "Done" runs once, after break.',
      lines: [L("count = 0", 0), L("while True:", 0), L("display.show(Image.YES)", 1, [0, 1], 1), L("sleep(300)", 1, [0, 1], 1), L("display.clear()", 0, [0, 1], 1), L("sleep(300)", 0, [0, 1], 1), L("count = count + 1", 1), L("if count == 3:", 1), L("break", 2), L('display.scroll("Done")', 1, [0, 1], 0)] },
  { goal: "Show YES and NO in turn forever, 300 ms each.", hint: "Everything that repeats goes inside the loop.", lines: [L("while True:", 0), L("display.show(Image.YES)", 1, [0, 1], 1), L("sleep(300)", 0, [0, 1], 1), L("display.show(Image.NO)", 0, [0, 1], 1), L("sleep(300)", 1, [0, 1], 1)] },
  { goal: "Scroll Hi once, then flash HAPPY forever.", hint: "Hi runs once, so it goes before the loop with no indent.", lines: [L("display.scroll(\"Hi\")", 1, [0, 1], 0), L("while True:", 0), L("display.show(Image.HAPPY)", 1, [0, 1], 1), L("sleep(500)", 0, [0, 1], 1), L("display.clear()", 1, [0, 1], 1), L("sleep(500)", 0, [0, 1], 1)] },
  { goal: "Show 1, 2, 3, 4, then stop and show NO.", hint: "break belongs to the if. NO runs once, after the loop.", lines: [L("count = 0", 0), L("while True:", 0), L("count = count + 1", 1), L("display.show(count)", 0, [0, 1], 1), L("sleep(400)", 1, [0, 1], 1), L("if count == 4:", 1), L("break", 1, [1, 2], 2), L("display.show(Image.NO)", 1, [0, 1], 0)] },
  { goal: "Flash the heart twice, then show SAD once.", hint: "The counting line has to be inside the loop, or count never reaches 2.", lines: [L("count = 0", 0), L("while True:", 0), L("display.show(Image.HEART)", 1), L("sleep(300)", 0, [0, 1], 1), L("display.clear()", 1, [0, 1], 1), L("sleep(300)", 1, [0, 1], 1), L("count = count + 1", 0, [0, 1], 1), L("if count == 2:", 1), L("break", 2), L("display.show(Image.SAD)", 1, [0, 1], 0)] },
  { goal: "Show the four arrows in turn forever.", hint: "Every line of the loop body needs the same indent.", lines: [L("while True:", 0), L("display.show(Image.ARROW_N)", 1), L("sleep(300)", 1, [0, 1], 1), L("display.show(Image.ARROW_E)", 0, [0, 1], 1), L("sleep(300)", 0, [0, 1], 1), L("display.show(Image.ARROW_S)", 1, [0, 1], 1), L("sleep(300)", 1, [0, 1], 1), L("display.show(Image.ARROW_W)", 0, [0, 1], 1), L("sleep(300)", 0, [0, 1], 1)] },
  { goal: "Scroll Go once, then show the up and down arrows forever.", hint: "Go runs once. The arrows and both waits repeat.", lines: [L("display.scroll(\"Go\")", 1, [0, 1], 0), L("while True:", 0), L("display.show(Image.ARROW_N)", 1), L("sleep(500)", 0, [0, 1], 1), L("display.show(Image.ARROW_S)", 0, [0, 1], 1), L("sleep(500)", 1, [0, 1], 1)] },
  { goal: "Show 1 and 2, then scroll Done once.", hint: "break needs two levels of indent. Done goes after the loop.", lines: [L("count = 0", 0), L("while True:", 0), L("count = count + 1", 1), L("display.show(count)", 1), L("sleep(500)", 0, [0, 1], 1), L("if count == 2:", 1), L("break", 1, [1, 2], 2), L("display.scroll(\"Done\")", 1, [0, 1], 0)] },
  { goal: "Clear the screen once at the start, then flash YES forever.", hint: "The first clear runs once, so it goes before the loop.", lines: [L("display.clear()", 1, [0, 1], 0), L("while True:", 0), L("display.show(Image.YES)", 1), L("sleep(200)", 0, [0, 1], 1), L("display.clear()", 0, [0, 1], 1), L("sleep(200)", 1, [0, 1], 1)] }
];

/* e2: when does it break? */
export const E2 = [{ start: 0, step: 1, limit: 5, op: "<" }, { start: 0, step: 1, limit: 4, op: "<=" }, { start: 0, step: 1, limit: 7, op: "<" },
    { start: 0, step: 2, limit: 9, op: "<" }, { start: 1, step: 1, limit: 6, op: "<=" }, { start: 0, step: 3, limit: 10, op: "<" },
    { start: 0, step: 2, limit: 8, op: "<=" }, { start: 5, step: 1, limit: 9, op: "<" }, { start: 0, step: 5, limit: 20, op: "<" }, { start: 1, step: 2, limit: 9, op: "<=" }, { start: 0, step: 4, limit: 10, op: "<=" }, { start: 2, step: 3, limit: 12, op: "<" }, { start: 3, step: 3, limit: 15, op: "<=" }, { start: 10, step: 5, limit: 30, op: "<" }, { start: 0, step: 6, limit: 20, op: "<" }];
