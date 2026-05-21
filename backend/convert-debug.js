// Script to convert debug-data.js to seed-debug.json
const fs = require('fs');
eval(fs.readFileSync('c:/Users/admin/Desktop/mindmatrix1/frontend/js/debug-data.js', 'utf8'));
const result = [];
for (const lang of ['java', 'python', 'c']) {
    for (const q of DEBUG_QUESTIONS[lang]) {
        result.push({
            title: q.title, language: lang, difficulty: q.difficulty,
            buggyCode: q.buggyCode, correctCode: q.correctCode,
            hint: q.hint, explanation: q.explanation
        });
    }
}
fs.writeFileSync('c:/Users/admin/Desktop/mindmatrix1/backend/src/main/resources/seed-debug.json', JSON.stringify(result, null, 2));
console.log('Written ' + result.length + ' debug problems');
