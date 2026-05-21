// Convert frontend data to seed JSON - compatible with WSH (no template literals)
var fso = new ActiveXObject("Scripting.FileSystemObject");

function readFile(path) {
    var f = fso.OpenTextFile(path, 1, false);
    var s = f.ReadAll();
    f.Close();
    return s;
}

function writeFile(path, content) {
    var f = fso.CreateTextFile(path, true, false);
    f.Write(content);
    f.Close();
}

// We need to handle backtick template literals - replace them with double quotes
function preprocessJS(code) {
    // Replace const/let with var for JScript compat
    code = code.replace(/\bconst\b/g, "var").replace(/\blet\b/g, "var");
    // Replace backtick strings with double-quoted strings
    var result = "";
    var inBacktick = false;
    for (var i = 0; i < code.length; i++) {
        var ch = code.charAt(i);
        if (ch === "`") {
            result += "\"";
            inBacktick = !inBacktick;
        } else if (inBacktick && ch === "\"") {
            result += "\\\"";
        } else if (inBacktick && ch === "\n") {
            result += "\\n";
        } else if (inBacktick && ch === "\r") {
            // skip CR
        } else {
            result += ch;
        }
    }
    return result;
}

// Process debug-data.js
var debugRaw = readFile("..\\frontend\\js\\debug-data.js");
var debugProcessed = preprocessJS(debugRaw);
eval(debugProcessed);

var debugResult = [];
var langs = ["java", "python", "c"];
for (var li = 0; li < langs.length; li++) {
    var lang = langs[li];
    var qs = DEBUG_QUESTIONS[lang];
    for (var qi = 0; qi < qs.length; qi++) {
        var q = qs[qi];
        debugResult.push({
            title: q.title,
            language: lang,
            difficulty: q.difficulty,
            buggyCode: q.buggyCode,
            correctCode: q.correctCode,
            hint: q.hint,
            explanation: q.explanation
        });
    }
}
writeFile("src\\main\\resources\\seed-debug.json", JSON.stringify(debugResult));
WScript.Echo("Written " + debugResult.length + " debug problems to seed-debug.json");

// Process dsa-data.js  
var dsaRaw = readFile("..\\frontend\\js\\dsa-data.js");
var dsaProcessed = preprocessJS(dsaRaw);
eval(dsaProcessed);

var dsaResult = [];
for (var di = 0; di < DSA_PROBLEMS.length; di++) {
    var p = DSA_PROBLEMS[di];
    dsaResult.push({
        title: p.title,
        description: p.description,
        difficulty: p.difficulty,
        topic: p.topic,
        constraints: p.constraints || "",
        examples: p.examples || "",
        expectedOutput: p.expectedOutput || "",
        javaStarter: p.javaStarter || "",
        javaSolution: p.javaSolution || "",
        pythonStarter: p.pythonStarter || "",
        pythonSolution: p.pythonSolution || "",
        cStarter: p.cStarter || "",
        cSolution: p.cSolution || "",
        testCases: JSON.stringify(p.testCases || [])
    });
}
writeFile("src\\main\\resources\\seed-dsa.json", JSON.stringify(dsaResult));
WScript.Echo("Written " + dsaResult.length + " DSA problems to seed-dsa.json");
