/* ============================================
   quiz-data.js — Quiz Questions Database
   Contains 60 questions: 20 Easy, 20 Medium, 20 Hard
   ============================================ */

const QUIZ_QUESTIONS = {
    easy: [
        {
            id: 'e1',
            question: "What is the time complexity of binary search?",
            optionA: "O(n)", optionB: "O(log n)", optionC: "O(n²)", optionD: "O(1)",
            correctAnswer: "B"
        },
        {
            id: 'e2',
            question: "Which data structure uses LIFO (Last In, First Out)?",
            optionA: "Queue", optionB: "Array", optionC: "Stack", optionD: "Linked List",
            correctAnswer: "C"
        },
        {
            id: 'e3',
            question: "What does SQL stand for?",
            optionA: "Structured Query Language", optionB: "Simple Question Language", optionC: "Standard Query Logic", optionD: "Sequential Query Language",
            correctAnswer: "A"
        },
        {
            id: 'e4',
            question: "Which keyword is used to create a class in Java?",
            optionA: "struct", optionB: "object", optionC: "class", optionD: "define",
            correctAnswer: "C"
        },
        {
            id: 'e5',
            question: "What is the default value of a boolean variable in Java?",
            optionA: "true", optionB: "false", optionC: "null", optionD: "0",
            correctAnswer: "B"
        },
        {
            id: 'e6',
            question: "Which of these is NOT a JavaScript data type?",
            optionA: "String", optionB: "Boolean", optionC: "Float", optionD: "Undefined",
            correctAnswer: "C"
        },
        {
            id: 'e7',
            question: "What is the correct file extension for Python files?",
            optionA: ".pt", optionB: ".pyt", optionC: ".py", optionD: ".python",
            correctAnswer: "C"
        },
        {
            id: 'e8',
            question: "In C, how do you insert a single line comment?",
            optionA: "// comment", optionB: "/* comment", optionC: "# comment", optionD: "<!-- comment -->",
            correctAnswer: "A"
        },
        {
            id: 'e9',
            question: "Which SQL statement is used to extract data from a database?",
            optionA: "EXTRACT", optionB: "OPEN", optionC: "GET", optionD: "SELECT",
            correctAnswer: "D"
        },
        {
            id: 'e10',
            question: "What is a primary key?",
            optionA: "A key to encrypt database", optionB: "A unique identifier for a record", optionC: "The first column of a table", optionD: "A password for the database",
            correctAnswer: "B"
        },
        {
            id: 'e11',
            question: "Which HTML tag is used to define an internal style sheet?",
            optionA: "<css>", optionB: "<script>", optionC: "<style>", optionD: "<link>",
            correctAnswer: "C"
        },
        {
            id: 'e12',
            question: "In OOP, what is the concept of wrapping data and methods into a single unit?",
            optionA: "Inheritance", optionB: "Encapsulation", optionC: "Polymorphism", optionD: "Abstraction",
            correctAnswer: "B"
        },
        {
            id: 'e13',
            question: "Which function is used to print output in Python?",
            optionA: "echo()", optionB: "printf()", optionC: "console.log()", optionD: "print()",
            correctAnswer: "D"
        },
        {
            id: 'e14',
            question: "What does HTML stand for?",
            optionA: "Hyper Text Markup Language", optionB: "High Text Markup Language", optionC: "Hyper Tabular Markup Language", optionD: "None of these",
            correctAnswer: "A"
        },
        {
            id: 'e15',
            question: "Which property is used to change the background color in CSS?",
            optionA: "color", optionB: "bgcolor", optionC: "background-color", optionD: "bg-color",
            correctAnswer: "C"
        },
        {
            id: 'e16',
            question: "What does DBMS stand for?",
            optionA: "Data Base Management System", optionB: "Digital Base Management System", optionC: "Data Backup Management System", optionD: "None of the above",
            correctAnswer: "A"
        },
        {
            id: 'e17',
            question: "Which of the following is a NoSQL database?",
            optionA: "MySQL", optionB: "PostgreSQL", optionC: "MongoDB", optionD: "Oracle",
            correctAnswer: "C"
        },
        {
            id: 'e18',
            question: "In Java, what is the size of an int variable?",
            optionA: "8 bits", optionB: "16 bits", optionC: "32 bits", optionD: "64 bits",
            correctAnswer: "C"
        },
        {
            id: 'e19',
            question: "Which operator is used to compare both value and type in JavaScript?",
            optionA: "==", optionB: "===", optionC: "!=", optionD: "=",
            correctAnswer: "B"
        },
        {
            id: 'e20',
            question: "What does GUI stand for?",
            optionA: "General User Interface", optionB: "Graphical User Interface", optionC: "Global User Interface", optionD: "Graphic Uniform Interface",
            correctAnswer: "B"
        }
    ],
    medium: [
        {
            id: 'm1',
            question: "Which sorting algorithm has the best average-case time complexity?",
            optionA: "Bubble Sort", optionB: "Selection Sort", optionC: "Merge Sort", optionD: "Insertion Sort",
            correctAnswer: "C"
        },
        {
            id: 'm2',
            question: "What is the purpose of the 'final' keyword in Java?",
            optionA: "To end a program", optionB: "To prevent modification/inheritance", optionC: "To declare a variable", optionD: "To create a loop",
            correctAnswer: "B"
        },
        {
            id: 'm3',
            question: "What is a deadlock in operating systems?",
            optionA: "A fast execution state", optionB: "When processes wait for each other indefinitely", optionC: "A memory leak", optionD: "A type of scheduling algorithm",
            correctAnswer: "B"
        },
        {
            id: 'm4',
            question: "In Python, which of the following is mutable?",
            optionA: "Tuple", optionB: "String", optionC: "List", optionD: "Integer",
            correctAnswer: "C"
        },
        {
            id: 'm5',
            question: "Which normal form removes transitive dependencies in a database?",
            optionA: "1NF", optionB: "2NF", optionC: "3NF", optionD: "BCNF",
            correctAnswer: "C"
        },
        {
            id: 'm6',
            question: "What is the time complexity of searching in a balanced Binary Search Tree?",
            optionA: "O(n)", optionB: "O(log n)", optionC: "O(n log n)", optionD: "O(1)",
            correctAnswer: "B"
        },
        {
            id: 'm7',
            question: "In C, what is a pointer?",
            optionA: "A variable that stores a memory address", optionB: "A floating point number", optionC: "A keyword", optionD: "A type of array",
            correctAnswer: "A"
        },
        {
            id: 'm8',
            question: "Which protocol is used for secure web communication?",
            optionA: "HTTP", optionB: "FTP", optionC: "HTTPS", optionD: "SMTP",
            correctAnswer: "C"
        },
        {
            id: 'm9',
            question: "What does the 'static' keyword mean in Java?",
            optionA: "It cannot be changed", optionB: "It belongs to the class, not an instance", optionC: "It is a constant", optionD: "It runs only once",
            correctAnswer: "B"
        },
        {
            id: 'm10',
            question: "In JavaScript, what is a closure?",
            optionA: "A function bundled with its lexical environment", optionB: "A way to stop a loop", optionC: "Closing a database connection", optionD: "An unhandled exception",
            correctAnswer: "A"
        },
        {
            id: 'm11',
            question: "Which HTTP method is typically used to update an existing resource completely?",
            optionA: "POST", optionB: "PUT", optionC: "PATCH", optionD: "UPDATE",
            correctAnswer: "B"
        },
        {
            id: 'm12',
            question: "What is the difference between inner join and left join?",
            optionA: "Left join includes unmatched rows from the left table", optionB: "Inner join includes unmatched rows", optionC: "They are the same", optionD: "Left join is faster",
            correctAnswer: "A"
        },
        {
            id: 'm13',
            question: "In OOP, what is method overloading?",
            optionA: "Overriding a parent method", optionB: "Multiple methods with the same name but different parameters", optionC: "Calling a method too many times", optionD: "Using super()",
            correctAnswer: "B"
        },
        {
            id: 'm14',
            question: "What does ACID stand for in databases?",
            optionA: "Atomicity, Consistency, Isolation, Durability", optionB: "Accuracy, Consistency, Integrity, Durability", optionC: "Atomicity, Concurrency, Isolation, Data", optionD: "None of these",
            correctAnswer: "A"
        },
        {
            id: 'm15',
            question: "Which of the following describes a RESTful API?",
            optionA: "Stateful", optionB: "Stateless", optionC: "Based on SOAP", optionD: "Uses only XML",
            correctAnswer: "B"
        },
        {
            id: 'm16',
            question: "In Java, which interface does a HashSet implement?",
            optionA: "List", optionB: "Set", optionC: "Map", optionD: "Queue",
            correctAnswer: "B"
        },
        {
            id: 'm17',
            question: "What does CORS stand for?",
            optionA: "Cross-Origin Resource Sharing", optionB: "Cross-Object Resource System", optionC: "Central Origin Response Server", optionD: "None of the above",
            correctAnswer: "A"
        },
        {
            id: 'm18',
            question: "What is the output of `typeof null` in JavaScript?",
            optionA: "null", optionB: "undefined", optionC: "object", optionD: "number",
            correctAnswer: "C"
        },
        {
            id: 'm19',
            question: "In Python, how do you define a function?",
            optionA: "function myFunction()", optionB: "def myFunction():", optionC: "void myFunction()", optionD: "create myFunction()",
            correctAnswer: "B"
        },
        {
            id: 'm20',
            question: "Which data structure is typically used to implement recursion?",
            optionA: "Queue", optionB: "Stack", optionC: "Tree", optionD: "Graph",
            correctAnswer: "B"
        }
    ],
    hard: [
        {
            id: 'h1',
            question: "What is the worst-case time complexity of QuickSort?",
            optionA: "O(n log n)", optionB: "O(n)", optionC: "O(n²)", optionD: "O(log n)",
            correctAnswer: "C"
        },
        {
            id: 'h2',
            question: "In a B-Tree of order m, what is the maximum number of children a node can have?",
            optionA: "m-1", optionB: "m", optionC: "m/2", optionD: "2m",
            correctAnswer: "B"
        },
        {
            id: 'h3',
            question: "What is the primary difference between a process and a thread?",
            optionA: "Threads share memory space, processes do not", optionB: "Processes share memory space, threads do not", optionC: "They are identical", optionD: "Threads cannot be preempted",
            correctAnswer: "A"
        },
        {
            id: 'h4',
            question: "Which design pattern ensures only one instance of a class exists?",
            optionA: "Factory", optionB: "Observer", optionC: "Singleton", optionD: "Decorator",
            correctAnswer: "C"
        },
        {
            id: 'h5',
            question: "In database concurrency control, what is a phantom read?",
            optionA: "Reading uncommitted data", optionB: "Reading a row that is later deleted", optionC: "Getting different rows in the same transaction due to another transaction's insert", optionD: "Overwriting uncommitted changes",
            correctAnswer: "C"
        },
        {
            id: 'h6',
            question: "What is the time complexity of Dijkstra's algorithm using a min-priority queue (binary heap)?",
            optionA: "O(V + E)", optionB: "O(V log V)", optionC: "O((V + E) log V)", optionD: "O(E log V)",
            correctAnswer: "C"
        },
        {
            id: 'h7',
            question: "In Java, what is the difference between Runnable and Callable?",
            optionA: "Runnable returns a result, Callable does not", optionB: "Callable returns a result and can throw checked exceptions", optionC: "They are the same", optionD: "Callable is used only for UI threads",
            correctAnswer: "B"
        },
        {
            id: 'h8',
            question: "What is a segmentation fault in C/C++?",
            optionA: "A syntax error", optionB: "Accessing restricted or unallocated memory", optionC: "Dividing by zero", optionD: "A linker error",
            correctAnswer: "B"
        },
        {
            id: 'h9',
            question: "In CAP theorem, what does the 'P' stand for?",
            optionA: "Performance", optionB: "Persistence", optionC: "Partition tolerance", optionD: "Processing",
            correctAnswer: "C"
        },
        {
            id: 'h10',
            question: "Which of these is true about the Python Global Interpreter Lock (GIL)?",
            optionA: "It allows true parallel execution of multiple threads", optionB: "It prevents multiple native threads from executing Python bytecodes at once", optionC: "It manages garbage collection exclusively", optionD: "It speeds up I/O bound tasks significantly",
            correctAnswer: "B"
        },
        {
            id: 'h11',
            question: "What does the volatile keyword do in Java?",
            optionA: "Makes a variable constant", optionB: "Ensures visibility of changes to variables across threads", optionC: "Prevents a method from being overridden", optionD: "Makes an object eligible for garbage collection",
            correctAnswer: "B"
        },
        {
            id: 'h12',
            question: "In SQL, what is the difference between RANK() and DENSE_RANK()?",
            optionA: "DENSE_RANK() leaves no gaps in ranking ties", optionB: "RANK() leaves no gaps in ranking ties", optionC: "There is no difference", optionD: "DENSE_RANK() is only for numeric columns",
            correctAnswer: "A"
        },
        {
            id: 'h13',
            question: "What is the purpose of the 'yield' keyword in Python?",
            optionA: "To pause the thread", optionB: "To return a value and terminate the function", optionC: "To produce a value from a generator and suspend its execution", optionD: "To yield execution to another process",
            correctAnswer: "C"
        },
        {
            id: 'h14',
            question: "Which scheduling algorithm is most likely to cause starvation?",
            optionA: "Round Robin", optionB: "Shortest Job First (SJF)", optionC: "First Come First Serve", optionD: "Multilevel Feedback Queue",
            correctAnswer: "B"
        },
        {
            id: 'h15',
            question: "In an AVL tree, what is the maximum difference in height between left and right subtrees?",
            optionA: "0", optionB: "1", optionC: "2", optionD: "log n",
            correctAnswer: "B"
        },
        {
            id: 'h16',
            question: "What is tail recursion?",
            optionA: "A recursive call that is the very last operation in the function", optionB: "Recursion that processes the tail of a list", optionC: "Recursion that never terminates", optionD: "Recursion with multiple base cases",
            correctAnswer: "A"
        },
        {
            id: 'h17',
            question: "Which memory allocation strategy in OS fits a process into the smallest hole that is big enough?",
            optionA: "First Fit", optionB: "Best Fit", optionC: "Worst Fit", optionD: "Next Fit",
            correctAnswer: "B"
        },
        {
            id: 'h18',
            question: "In JavaScript, what does `Promise.all()` do?",
            optionA: "Resolves when the first promise resolves", optionB: "Resolves when all promises resolve, rejects if any reject", optionC: "Executes promises sequentially", optionD: "Ignores rejected promises",
            correctAnswer: "B"
        },
        {
            id: 'h19',
            question: "What is a bloom filter used for?",
            optionA: "Sorting data in O(n) time", optionB: "Probabilistic testing of set membership (may have false positives)", optionC: "Compressing images", optionD: "Generating random numbers",
            correctAnswer: "B"
        },
        {
            id: 'h20',
            question: "In Java, what happens if an exception is thrown inside a finally block?",
            optionA: "It is ignored", optionB: "It replaces the original exception thrown in the try block", optionC: "The program terminates immediately", optionD: "It causes a compilation error",
            correctAnswer: "B"
        }
    ]
};
