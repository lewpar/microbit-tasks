// Data for the Selection Lab one-off activities (custom.jsx), copied from the original page.

/* ---------- s1: which path runs? ---------- */
const H = ["from microbit import *", ""];
export const S1 = [
  { lines: H.concat(["age = 12", "if age >= 18:", '    display.scroll("Adult")', "else:", '    display.scroll("Minor")']),
    opts: ["Adult", "Minor", "Adult, then Minor"], a: 1, why: "12 >= 18 is False, so the else block runs." },
  { lines: H.concat(["age = 16", "if age >= 18:", '    display.scroll("Adult")', "elif age >= 16:", '    display.scroll("Almost!")', "else:", '    display.scroll("Young")']),
    opts: ["Adult", "Almost!", "Young"], a: 1, why: "16 >= 18 is False, but 16 >= 16 is True, so the elif block runs and the else is skipped." },
  { lines: H.concat(["score = 85", "if score > 90:", '    display.scroll("Excellent")', "elif score > 70:", '    display.scroll("Good")', "else:", '    display.scroll("Needs work")']),
    opts: ["Excellent", "Good", "Needs work"], a: 1, why: "85 > 90 is False. 85 > 70 is True, so Good runs." },
  { lines: H.concat(["score = 95", "if score > 90:", '    display.scroll("Excellent")', "elif score > 70:", '    display.scroll("Good")', "else:", '    display.scroll("Needs work")']),
    opts: ["Excellent", "Good", "Excellent, then Good"], a: 0, why: "95 > 90 is True, so Excellent runs. Once one block runs, Python skips the rest of the chain, even though 95 > 70 is also True." },
  { lines: H.concat(["score = 90", "if score > 90:", '    display.scroll("Excellent")', "elif score > 70:", '    display.scroll("Good")', "else:", '    display.scroll("Needs work")']),
    opts: ["Excellent", "Good", "Needs work"], a: 1, why: "90 > 90 is False, because 90 is not bigger than itself. You'd need >= to include 90." },
  { lines: H.concat(["import music", "", "beep_twice = False", "beep_thrice = True", "", "if beep_twice == True:", "    music.pitch(880, 200)", "    sleep(200)", "    music.pitch(880, 200)", "    sleep(200)",
      "if beep_thrice == True:", "    music.pitch(988, 200)", "    sleep(200)", "    music.pitch(988, 200)", "    sleep(200)", "    music.pitch(988, 200)", "    sleep(200)"]),
    opts: ["Two beeps", "Three beeps", "Five beeps", "No beeps"], a: 1, why: "These are two separate if statements. The first is False and is skipped. The second is True, so it plays three beeps." },
  { lines: H.concat(["number = 0", "if number > 0:", '    display.scroll("Positive")', "elif number < 0:", '    display.scroll("Negative")', "else:", '    display.scroll("Zero")']),
    opts: ["Positive", "Negative", "Zero"], a: 2, why: "0 isn't bigger or smaller than 0, so both conditions are False and else runs." },
  { lines: H.concat(['name = "lewis"', 'if name == "Lewis":', '    display.scroll("Teach me web")', "else:", '    display.scroll("Hello " + name)']),
    opts: ["Teach me web", "Hello lewis", "An error"], a: 1, why: 'Text comparisons are case-sensitive. "lewis" is not the same as "Lewis", so else runs.' },
  { lines: H.concat(["temp = 30", "if temp > 20:", '    display.scroll("Warm")', "if temp > 25:", '    display.scroll("Hot")']),
    opts: ["Warm", "Hot", "Warm, then Hot"], a: 2, why: "Two separate if statements are both checked. 30 > 20 and 30 > 25 are both True, so both run." },
  { lines: H.concat(["temp = 30", "if temp > 25:", '    display.scroll("Hot")', "elif temp > 20:", '    display.scroll("Warm")']),
    opts: ["Warm", "Hot", "Hot, then Warm"], a: 1, why: "With elif, only the first True branch runs. Compare this with the previous program." },
{ lines: ["from microbit import *", "", "speed = 70", "if speed > 60:", "    display.scroll(\"Slow down\")", "else:", "    display.scroll(\"OK\")"], opts: ["OK", "Slow down", "Slow down, then OK"], a: 1, why: "70 > 60 is True, so the if block runs and else is skipped." },
{ lines: ["from microbit import *", "", "mark = 50", "if mark > 50:", "    display.scroll(\"Merit\")", "elif mark >= 50:", "    display.scroll(\"Pass\")", "else:", "    display.scroll(\"Fail\")"], opts: ["Merit", "Fail", "Pass"], a: 2, why: "50 > 50 is False, but 50 >= 50 is True." },
{ lines: ["from microbit import *", "", "colour = \"green\"", "if colour == \"red\":", "    display.scroll(\"Stop\")", "elif colour == \"green\":", "    display.scroll(\"Go\")", "else:", "    display.scroll(\"Wait\")"], opts: ["Go", "Stop", "Wait"], a: 0, why: "The first check is False and the second is True." },
{ lines: ["from microbit import *", "", "n = 12", "if n > 10:", "    display.scroll(\"Big\")", "if n > 20:", "    display.scroll(\"Huge\")"], opts: ["Huge", "Big", "Big, then Huge"], a: 1, why: "Two separate ifs. Only the first one is True." },
{ lines: ["from microbit import *", "", "n = 7", "if n % 2 == 0:", "    display.scroll(\"Even\")", "else:", "    display.scroll(\"Odd\")"], opts: ["Even", "An error", "Odd"], a: 2, why: "7 % 2 is 1, so the condition is False and else runs." }
];

/* ---------- s2: find the boundary. targets are [task, word shown, exact value] ---------- */
export const S2 = [
  { v: "temp", min: 0, max: 40, start: 20,
    body: ["if temp >= 25:", '    display.scroll("Hot")', "elif temp >= 15:", '    display.scroll("Warm")', "else:", '    display.scroll("Cold")'],
    targets: [["Show Hot with the lowest possible temp", "Hot", 25], ["Show Cold with the highest possible temp", "Cold", 14], ["Show Warm with the lowest possible temp", "Warm", 15]] },
  { v: "score", min: 0, max: 100, start: 50,
    body: ["if score > 90:", '    display.scroll("A")', "elif score > 70:", '    display.scroll("B")', "else:", '    display.scroll("C")'],
    targets: [["Show A with the lowest possible score", "A", 91], ["Show B with the lowest possible score", "B", 71], ["Show C with the highest possible score", "C", 70]] },
  { v: "age", min: 0, max: 30, start: 10,
    body: ["if age >= 18:", '    display.scroll("Adult")', "elif age >= 16:", '    display.scroll("Almost!")', "else:", '    display.scroll("Young")'],
    targets: [["Show Adult with the lowest possible age", "Adult", 18], ["Show Almost! with its lowest age", "Almost!", 16], ["Show Almost! with its highest age", "Almost!", 17], ["Show Young with the highest possible age", "Young", 15]] },
{ v: "speed", min: 0, max: 100, start: 30, body: ["if speed > 60:", "    display.scroll(\"Slow down\")", "else:", "    display.scroll(\"OK\")"], targets: [["Show Slow down with the lowest possible speed", "Slow down", 61], ["Show OK with the highest possible speed", "OK", 60]] },
{ v: "mark", min: 0, max: 100, start: 40, body: ["if mark >= 80:", "    display.scroll(\"A\")", "elif mark >= 50:", "    display.scroll(\"Pass\")", "else:", "    display.scroll(\"Fail\")"], targets: [["Show A with the lowest possible mark", "A", 80], ["Show Pass with its highest mark", "Pass", 79], ["Show Fail with the highest possible mark", "Fail", 49]] }
];

/* ---------- s3: ask the user. lines(noInt); each target is [task, test(run)] ---------- */
const AGE = withInt => ["from microbit import *", "", withInt ? 'age = int(input("Please enter your age: "))' : 'age = input("Please enter your age: ")',
  "if age >= 18:", '    display.scroll("Adult")', "elif age >= 16:", '    display.scroll("Almost!")', "else:", '    display.scroll("Young")'];
const NAME = ["from microbit import *", "", 'name = input("What is your name? ")', 'if name == "Mohammed":', '    display.scroll("Teach me IoT")', 'elif name == "Lewis":', '    display.scroll("Teach me web")',
  'elif name == "Anh":', '    display.scroll("Don\'t teach me Cyber")', "else:", '    display.scroll("Hello " + name)'];
export const S3 = [
  { lines: noInt => AGE(!noInt), intToggle: true,
    targets: [["Show Adult", o => o.shown === "Adult"], ["Show Almost!", o => o.shown === "Almost!"], ["Show Young", o => o.shown === "Young"], ["Remove int() and see what goes wrong", o => o.error === "TypeError"]] },
  { lines: () => NAME, intToggle: false,
    targets: [["Show Teach me IoT", o => o.shown === "Teach me IoT"], ["Show Teach me web", o => o.shown === "Teach me web"], ["Show Don't teach me Cyber", o => o.shown === "Don't teach me Cyber"],
      ["Greet someone else by name", o => /^Hello /.test(o.shown || "") && !["mohammed", "lewis", "anh"].includes(o.typed.toLowerCase())],
      ["Type one of the three names in lower case. What happens?", o => /^Hello /.test(o.shown || "") && ["mohammed", "lewis", "anh"].includes(o.typed) ]] },
  { lines: () => ["from microbit import *", "", "temp = int(input(\"Temperature? \"))", "if temp > 25:", "    display.scroll(\"Hot\")", "elif temp > 15:", "    display.scroll(\"Warm\")", "else:", "    display.scroll(\"Cold\")"], intToggle: false,
    targets: [["Show Hot", o => o.shown === "Hot"], ["Show Warm", o => o.shown === "Warm"], ["Show Cold", o => o.shown === "Cold"], ["Type exactly 25. Hot or Warm?", o => o.typed.trim() === "25" && o.shown === "Warm"], ["Type a temperature below zero", o => /^\s*-\d+\s*$/.test(o.typed) && o.shown === "Cold"], ["Type a word instead of a number", o => o.error === "ValueError"]] }
];

/* ---------- l1: belongs to the if, or the loop? ---------- */
// L(text, indent, [low, high] if movable, correct indent)
const L = (t, ind = 0, tog = null, target) => ({ t, ind, tog, target: target === undefined ? ind : target });
const HEAD = [L("from microbit import *"), L("import music"), L("")];
export const L1 = [
  { goal: "Play two beeps only while button A is pressed. Nothing should happen otherwise.", sensors: [],
    hint: "Run it without pressing anything and listen. The last two lines belong to the loop, so they run every time round. Move them into the if.",
    lines: HEAD.concat([L("while True:"), L("if button_a.is_pressed():", 1), L("music.pitch(440, 200)", 2, [1, 2], 2), L("sleep(500)", 2, [1, 2], 2), L("music.pitch(440, 200)", 1, [1, 2], 2), L("sleep(500)", 1, [1, 2], 2)]) },
  { goal: "Show YES while A is held and NO the rest of the time, checking every 300 ms.", sensors: [],
    hint: "NO belongs to the else, and the 300 ms wait belongs to the loop so it happens every time round.",
    lines: HEAD.concat([L("while True:"), L("if button_a.is_pressed():", 1), L("display.show(Image.YES)", 2), L("else:", 1), L("display.show(Image.NO)", 1, [1, 2], 2), L("sleep(300)", 2, [1, 2], 1)]) },
  { goal: "A plays a low note and B plays a high note. Each button should work on its own.", sensors: [],
    hint: "Right now B is only checked while A is held, because its if is inside A's if. Move B's if back to the loop level.",
    lines: HEAD.concat([L("while True:"), L("if button_a.is_pressed():", 1), L("music.pitch(440, 200)", 2), L("if button_b.is_pressed():", 2, [1, 2], 1), L("music.pitch(880, 200)", 3, [2, 3], 2), L("sleep(100)", 1)]) },
  { goal: "Pick a random direction, scroll its letter, then wait 1.5 seconds. Every time.", sensors: [],
    hint: "The wait is inside the last elif, so it only happens when num is 4. It belongs to the loop.",
    lines: [L("from microbit import *"), L("import random"), L(""), L("while True:"), L("num = random.randint(1, 4)", 1), L("if num == 1:", 1), L('display.scroll("F")', 2), L("elif num == 2:", 1), L('display.scroll("B")', 2),
      L("elif num == 3:", 1), L('display.scroll("L")', 2), L("elif num == 4:", 1), L('display.scroll("R")', 2), L("sleep(1500)", 2, [1, 2], 1)] },
  { goal: "Show YES and beep only when it's bright. Drag the light slider to test it.", sensors: ["light"],
    hint: "The beep is at loop level, so it plays even in the dark. Move it into the if.",
    lines: HEAD.concat([L("light_threshold = 150"), L("while True:"), L("if display.read_light_level() > light_threshold:", 1), L("display.show(Image.YES)", 2), L("music.pitch(1000, 200)", 1, [1, 2], 2), L("sleep(500)", 1)]) },
{ goal: "Show YES only while B is held, and clear the screen otherwise.", sensors: [], hint: "The clear belongs to the else, and the wait belongs to the loop.", lines: [L("from microbit import *", 0), L("import music", 0), L("", 0), L("while True:", 0), L("if button_b.is_pressed():", 1), L("display.show(Image.YES)", 2), L("else:", 1), L("display.clear()", 1, [1, 2], 2), L("sleep(100)", 2, [1, 2], 1)] },
{ goal: "Show ASLEEP in the dark (below 50) and HAPPY otherwise.", sensors: ["light"], hint: "HAPPY belongs to the else. The wait is for the loop.", lines: [L("from microbit import *", 0), L("import music", 0), L("", 0), L("while True:", 0), L("if display.read_light_level() < 50:", 1), L("display.show(Image.ASLEEP)", 2), L("else:", 1), L("display.show(Image.HAPPY)", 1, [1, 2], 2), L("sleep(500)", 2, [1, 2], 1)] },
{ goal: "A shows HAPPY and B shows SAD, each on its own.", sensors: [], hint: "B's if is nested inside A's. Move it back to loop level, with its picture under it.", lines: [L("from microbit import *", 0), L("import music", 0), L("", 0), L("while True:", 0), L("if button_a.is_pressed():", 1), L("display.show(Image.HAPPY)", 2), L("if button_b.is_pressed():", 2, [1, 2], 1), L("display.show(Image.SAD)", 3, [2, 3], 2), L("sleep(100)", 1)] },
{ goal: "Beep when something is close to the sensor (pin 1 below 100). Check every 200 ms.", sensors: ["pin1"], hint: "The beep belongs to the if. The wait belongs to the loop.", lines: [L("from microbit import *", 0), L("import music", 0), L("", 0), L("while True:", 0), L("if pin1.read_analog() < 100:", 1), L("music.pitch(440, 200)", 1, [1, 2], 2), L("sleep(200)", 2, [1, 2], 1)] },
{ goal: "Pick and show a new dice number every second.", sensors: [], hint: "Picking the number has to happen inside the loop, every time round.", lines: [L("from microbit import *", 0), L("import random", 0), L("", 0), L("while True:", 0), L("num = random.randint(1, 6)", 2, [1, 2], 1), L("display.show(num)", 1), L("sleep(1000)", 2, [1, 2], 1)] },
{ goal: "Show NO when B is pressed. The 300 ms wait should happen every time round.", sensors: [], hint: "The wait belongs to the loop, not the if.", lines: [L("from microbit import *", 0), L("import music", 0), L("", 0), L("while True:", 0), L("if button_b.is_pressed():", 1), L("display.show(Image.NO)", 2), L("sleep(300)", 2, [1, 2], 1)] },
{ goal: "Play a low note on A and a high note on B.", sensors: [], hint: "Each note belongs to its own if.", lines: [L("from microbit import *", 0), L("import music", 0), L("", 0), L("while True:", 0), L("if button_a.is_pressed():", 1), L("music.pitch(440, 200)", 1, [1, 2], 2), L("if button_b.is_pressed():", 1), L("music.pitch(880, 200)", 1, [1, 2], 2), L("sleep(100)", 1)] },
{ goal: "Night light: show the square when it's dark, clear the screen otherwise.", sensors: ["light"], hint: "else must line up with its if.", lines: [L("from microbit import *", 0), L("import music", 0), L("", 0), L("while True:", 0), L("if display.read_light_level() < 50:", 1), L("display.show(Image.SQUARE)", 2), L("else:", 2, [1, 2], 1), L("display.clear()", 2), L("sleep(200)", 1)] },
{ goal: "Clap to show a heart; clear it otherwise. The threshold is set once.", sensors: ["clap"], hint: "The threshold line runs once, before the loop. The clear belongs to the else.", lines: [L("from microbit import *", 0), L("", 0), L("microphone.set_threshold(SoundEvent.LOUD, 120)", 1, [0, 1], 0), L("while True:", 0), L("if microphone.was_event(SoundEvent.LOUD):", 1), L("display.show(Image.HEART)", 2), L("else:", 1), L("display.clear()", 1, [1, 2], 2), L("sleep(300)", 1)] },
{ goal: "Show YES only when both A and B are held.", sensors: [], hint: "The picture belongs to the if.", lines: [L("from microbit import *", 0), L("import music", 0), L("", 0), L("while True:", 0), L("if button_a.is_pressed() and button_b.is_pressed():", 1), L("display.show(Image.YES)", 1, [1, 2], 2), L("sleep(100)", 1)] }
];

/* ---------- l2: sensor lab ---------- */
export const L2 = {
  buttons: { sensors: [], param: null,
    lines: () => ["from microbit import *", "import music", "", "while True:", "    if button_a.is_pressed():", "        music.pitch(440, 200)", "        sleep(500)", "        music.pitch(440, 200)", "        sleep(500)"] },
  obstacle: { sensors: ["pin1"], param: { label: "obstacle limit", values: [100, 300, 500], def: 100 },
    lines: v => ["from microbit import *", "import music", "", "while True:", "    # Reads an analog signal from pin 1", "    # A low reading means an obstacle is close", `    if pin1.read_analog() < ${v}:`, "        music.pitch(440, 200)", "    sleep(200)"] },
  clap: { sensors: ["clap"], param: { label: "loud threshold", values: [100, 150, 200], def: 150 },
    lines: v => ["from microbit import *", "import music", "", '# What counts as a "loud" sound (0-255)', `microphone.set_threshold(SoundEvent.LOUD, ${v})`, "while True:", "    if microphone.was_event(SoundEvent.LOUD):", "        music.pitch(440, 200)", "        sleep(500)", "    sleep(300)"] },
  light: { sensors: ["light"], param: { label: "light_threshold", values: [50, 100, 150, 200, 250], def: 150 },
    lines: v => ["from microbit import *", "import music", "", `light_threshold = ${v}`, "while True:", "    if display.read_light_level() > light_threshold:", "        # Bright light detected - high-pitched tone", "        music.pitch(1000, 200)", "        sleep(500)", "    sleep(500)"] },
  random: { sensors: [], param: null,
    lines: () => ["from microbit import *", "import random", "import music", "", "while True:", "    num = random.randint(1, 4)", "    if num == 1:", '        display.scroll("F")   # Forward', "        music.pitch(440, 300)",
      "    elif num == 2:", '        display.scroll("B")   # Backward', "        music.pitch(330, 300)", "    elif num == 3:", '        display.scroll("L")   # Left', "        music.pitch(550, 300)",
      "    elif num == 4:", '        display.scroll("R")   # Right', "        music.pitch(660, 300)", "    sleep(1500)"] }
};
