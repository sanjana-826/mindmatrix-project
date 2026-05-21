/* ============================================
   debug-data.js — 60 Debug Questions
   20 Java + 20 Python + 20 C
   Each question has buggy code, correct code,
   hint, and explanation. NO error message shown.
   ============================================ */

const DEBUG_QUESTIONS = {

  java: [
    {
      id: 'j1', title: 'Array Sum Calculator', difficulty: 'Easy',
      buggyCode: `public class ArraySum {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3, 4, 5};\n        int sum = 0;\n        for (int i = 0; i <= nums.length; i++) {\n            sum += nums[i];\n        }\n        System.out.println("Sum: " + sum);\n    }\n}`,
      correctCode: `public class ArraySum {\n    public static void main(String[] args) {\n        int[] nums = {1, 2, 3, 4, 5};\n        int sum = 0;\n        for (int i = 0; i < nums.length; i++) {\n            sum += nums[i];\n        }\n        System.out.println("Sum: " + sum);\n    }\n}`,
      hint: 'Check the loop boundary condition carefully.',
      explanation: 'The loop uses <= instead of <, causing an ArrayIndexOutOfBoundsException. Array indices go from 0 to length-1.'
    },
    {
      id: 'j2', title: 'String Comparison', difficulty: 'Easy',
      buggyCode: `public class StringCheck {\n    public static void main(String[] args) {\n        String a = new String("hello");\n        String b = new String("hello");\n        if (a == b) {\n            System.out.println("Equal");\n        } else {\n            System.out.println("Not Equal");\n        }\n    }\n}`,
      correctCode: `public class StringCheck {\n    public static void main(String[] args) {\n        String a = new String("hello");\n        String b = new String("hello");\n        if (a.equals(b)) {\n            System.out.println("Equal");\n        } else {\n            System.out.println("Not Equal");\n        }\n    }\n}`,
      hint: 'How do you compare String content in Java?',
      explanation: '== compares references, not content. Use .equals() to compare String values.'
    },
    {
      id: 'j3', title: 'Factorial Function', difficulty: 'Medium',
      buggyCode: `public class Factorial {\n    public static int factorial(int n) {\n        int result = 0;\n        for (int i = 1; i <= n; i++) {\n            result *= i;\n        }\n        return result;\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}`,
      correctCode: `public class Factorial {\n    public static int factorial(int n) {\n        int result = 1;\n        for (int i = 1; i <= n; i++) {\n            result *= i;\n        }\n        return result;\n    }\n    public static void main(String[] args) {\n        System.out.println(factorial(5));\n    }\n}`,
      hint: 'What happens when you multiply anything by 0?',
      explanation: 'result is initialized to 0. Multiplying by 0 always gives 0. It should start at 1.'
    },
    {
      id: 'j4', title: 'Reverse a String', difficulty: 'Medium',
      buggyCode: `public class ReverseString {\n    public static String reverse(String s) {\n        String result = "";\n        for (int i = s.length(); i >= 0; i--) {\n            result += s.charAt(i);\n        }\n        return result;\n    }\n    public static void main(String[] args) {\n        System.out.println(reverse("hello"));\n    }\n}`,
      correctCode: `public class ReverseString {\n    public static String reverse(String s) {\n        String result = "";\n        for (int i = s.length() - 1; i >= 0; i--) {\n            result += s.charAt(i);\n        }\n        return result;\n    }\n    public static void main(String[] args) {\n        System.out.println(reverse("hello"));\n    }\n}`,
      hint: 'What is the valid index range for charAt()?',
      explanation: 'Starting at s.length() causes StringIndexOutOfBoundsException. Should start at s.length() - 1.'
    },
    {
      id: 'j5', title: 'Find Maximum in Array', difficulty: 'Easy',
      buggyCode: `public class FindMax {\n    public static void main(String[] args) {\n        int[] arr = {3, 7, 2, 9, 4};\n        int max = 0;\n        for (int i = 0; i < arr.length; i++) {\n            if (arr[i] > max) {\n                max = arr[i];\n            }\n        }\n        System.out.println("Max: " + max);\n    }\n}`,
      correctCode: `public class FindMax {\n    public static void main(String[] args) {\n        int[] arr = {3, 7, 2, 9, 4};\n        int max = arr[0];\n        for (int i = 1; i < arr.length; i++) {\n            if (arr[i] > max) {\n                max = arr[i];\n            }\n        }\n        System.out.println("Max: " + max);\n    }\n}`,
      hint: 'What if all numbers in the array are negative?',
      explanation: 'Initializing max to 0 fails for arrays with all negative numbers. Initialize with arr[0] instead.'
    },
    {
      id: 'j6', title: 'Even or Odd Checker', difficulty: 'Easy',
      buggyCode: `public class EvenOdd {\n    public static void main(String[] args) {\n        int num = 7;\n        if (num % 2 = 0) {\n            System.out.println("Even");\n        } else {\n            System.out.println("Odd");\n        }\n    }\n}`,
      correctCode: `public class EvenOdd {\n    public static void main(String[] args) {\n        int num = 7;\n        if (num % 2 == 0) {\n            System.out.println("Even");\n        } else {\n            System.out.println("Odd");\n        }\n    }\n}`,
      hint: 'Look at the operator used in the if condition.',
      explanation: 'Single = is assignment, not comparison. Use == for equality check.'
    },
    {
      id: 'j7', title: 'Bubble Sort', difficulty: 'Hard',
      buggyCode: `public class BubbleSort {\n    public static void sort(int[] arr) {\n        for (int i = 0; i < arr.length; i++) {\n            for (int j = 0; j < arr.length; j++) {\n                if (arr[j] > arr[j + 1]) {\n                    int temp = arr[j];\n                    arr[j] = arr[j + 1];\n                    arr[j + 1] = temp;\n                }\n            }\n        }\n    }\n    public static void main(String[] args) {\n        int[] arr = {5, 3, 8, 1, 2};\n        sort(arr);\n        for (int n : arr) System.out.print(n + " ");\n    }\n}`,
      correctCode: `public class BubbleSort {\n    public static void sort(int[] arr) {\n        for (int i = 0; i < arr.length - 1; i++) {\n            for (int j = 0; j < arr.length - 1 - i; j++) {\n                if (arr[j] > arr[j + 1]) {\n                    int temp = arr[j];\n                    arr[j] = arr[j + 1];\n                    arr[j + 1] = temp;\n                }\n            }\n        }\n    }\n    public static void main(String[] args) {\n        int[] arr = {5, 3, 8, 1, 2};\n        sort(arr);\n        for (int n : arr) System.out.print(n + " ");\n    }\n}`,
      hint: 'Check both loop boundaries. What happens when j+1 goes out of bounds?',
      explanation: 'Inner loop goes to arr.length causing arr[j+1] to be out of bounds. Should be arr.length - 1 - i.'
    },
    {
      id: 'j8', title: 'Fibonacci Sequence', difficulty: 'Medium',
      buggyCode: `public class Fibonacci {\n    public static int fib(int n) {\n        if (n == 0) return 0;\n        if (n == 1) return 1;\n        return fib(n - 1) + fib(n - 3);\n    }\n    public static void main(String[] args) {\n        for (int i = 0; i < 8; i++)\n            System.out.print(fib(i) + " ");\n    }\n}`,
      correctCode: `public class Fibonacci {\n    public static int fib(int n) {\n        if (n == 0) return 0;\n        if (n == 1) return 1;\n        return fib(n - 1) + fib(n - 2);\n    }\n    public static void main(String[] args) {\n        for (int i = 0; i < 8; i++)\n            System.out.print(fib(i) + " ");\n    }\n}`,
      hint: 'Check the recursive formula for Fibonacci.',
      explanation: 'fib(n-3) should be fib(n-2). Fibonacci is f(n) = f(n-1) + f(n-2).'
    },
    {
      id: 'j9', title: 'ArrayList Remove', difficulty: 'Hard',
      buggyCode: `import java.util.ArrayList;\npublic class RemoveEvens {\n    public static void main(String[] args) {\n        ArrayList<Integer> list = new ArrayList<>();\n        list.add(1); list.add(2); list.add(3); list.add(4); list.add(5);\n        for (int i = 0; i < list.size(); i++) {\n            if (list.get(i) % 2 == 0) {\n                list.remove(i);\n            }\n        }\n        System.out.println(list);\n    }\n}`,
      correctCode: `import java.util.ArrayList;\npublic class RemoveEvens {\n    public static void main(String[] args) {\n        ArrayList<Integer> list = new ArrayList<>();\n        list.add(1); list.add(2); list.add(3); list.add(4); list.add(5);\n        for (int i = list.size() - 1; i >= 0; i--) {\n            if (list.get(i) % 2 == 0) {\n                list.remove(i);\n            }\n        }\n        System.out.println(list);\n    }\n}`,
      hint: 'What happens to indices when you remove an element while iterating forward?',
      explanation: 'Removing while iterating forward skips elements because indices shift. Iterate backwards instead.'
    },
    {
      id: 'j10', title: 'Null Pointer Check', difficulty: 'Medium',
      buggyCode: `public class NullCheck {\n    public static int getLength(String s) {\n        return s.length();\n    }\n    public static void main(String[] args) {\n        String text = null;\n        System.out.println(getLength(text));\n    }\n}`,
      correctCode: `public class NullCheck {\n    public static int getLength(String s) {\n        if (s == null) return 0;\n        return s.length();\n    }\n    public static void main(String[] args) {\n        String text = null;\n        System.out.println(getLength(text));\n    }\n}`,
      hint: 'What happens when you call a method on null?',
      explanation: 'Calling .length() on null throws NullPointerException. Add a null check before accessing methods.'
    },
    {
      id: 'j11', title: 'Missing Return Statement', difficulty: 'Easy',
      buggyCode: `public class Add {\n    public static int sum(int a, int b) {\n        int s = a + b;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(2, 3));\n    }\n}`,
      correctCode: `public class Add {\n    public static int sum(int a, int b) {\n        int s = a + b;\n        return s;\n    }\n    public static void main(String[] args) {\n        System.out.println(sum(2, 3));\n    }\n}`,
      hint: 'What must a method returning int do?',
      explanation: 'The method declares it returns an int but lacks a return statement.'
    },
    {
      id: 'j12', title: 'Integer Division', difficulty: 'Easy',
      buggyCode: `public class Div {\n    public static void main(String[] args) {\n        double result = 5 / 2;\n        System.out.println(result);\n    }\n}`,
      correctCode: `public class Div {\n    public static void main(String[] args) {\n        double result = 5.0 / 2;\n        System.out.println(result);\n    }\n}`,
      hint: '5 / 2 performs integer division.',
      explanation: 'Integer division drops the decimal. Make one operand a double (e.g. 5.0) for precise division.'
    },
    {
      id: 'j13', title: 'Uninitialized Variable', difficulty: 'Easy',
      buggyCode: `public class Uninit {\n    public static void main(String[] args) {\n        int x;\n        System.out.println(x);\n    }\n}`,
      correctCode: `public class Uninit {\n    public static void main(String[] args) {\n        int x = 0;\n        System.out.println(x);\n    }\n}`,
      hint: 'Local variables must be initialized before use.',
      explanation: 'Local variables do not have default values in Java. Initialize x before printing.'
    },
    {
      id: 'j14', title: 'Array Initialization', difficulty: 'Medium',
      buggyCode: `public class ArrInit {\n    public static void main(String[] args) {\n        int[] arr = new int[5];\n        arr = {1, 2, 3, 4, 5};\n    }\n}`,
      correctCode: `public class ArrInit {\n    public static void main(String[] args) {\n        int[] arr = {1, 2, 3, 4, 5};\n    }\n}`,
      hint: 'Array constants can only be used in initializers.',
      explanation: 'You cannot reassign an array using the shorthand {} syntax after declaration.'
    },
    {
      id: 'j15', title: 'Class Cast Exception', difficulty: 'Medium',
      buggyCode: `public class Cast {\n    public static void main(String[] args) {\n        Object obj = "Hello";\n        Integer num = (Integer) obj;\n    }\n}`,
      correctCode: `public class Cast {\n    public static void main(String[] args) {\n        Object obj = "Hello";\n        if (obj instanceof Integer) {\n            Integer num = (Integer) obj;\n        }\n    }\n}`,
      hint: 'Can you cast a String to an Integer directly?',
      explanation: 'Casting a String object to Integer throws ClassCastException. Use instanceof check.'
    },
    {
      id: 'j16', title: 'Concurrent Modification', difficulty: 'Hard',
      buggyCode: `import java.util.*;\npublic class ConMod {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(Arrays.asList("a", "b", "c"));\n        for (String s : list) {\n            if (s.equals("b")) list.remove(s);\n        }\n    }\n}`,
      correctCode: `import java.util.*;\npublic class ConMod {\n    public static void main(String[] args) {\n        List<String> list = new ArrayList<>(Arrays.asList("a", "b", "c"));\n        Iterator<String> it = list.iterator();\n        while (it.hasNext()) {\n            if (it.next().equals("b")) it.remove();\n        }\n    }\n}`,
      hint: 'You cannot modify a collection while iterating over it with a for-each loop.',
      explanation: 'Modifying a list in a for-each loop throws ConcurrentModificationException. Use an Iterator.'
    },
    {
      id: 'j17', title: 'Static Context', difficulty: 'Medium',
      buggyCode: `public class StaticCtx {\n    int x = 10;\n    public static void main(String[] args) {\n        System.out.println(x);\n    }\n}`,
      correctCode: `public class StaticCtx {\n    static int x = 10;\n    public static void main(String[] args) {\n        System.out.println(x);\n    }\n}`,
      hint: 'Can a static method access a non-static variable?',
      explanation: 'Non-static variable x cannot be referenced from a static context. Make x static.'
    },
    {
      id: 'j18', title: 'Infinite Recursion', difficulty: 'Medium',
      buggyCode: `public class Recursion {\n    public static void run() {\n        run();\n    }\n    public static void main(String[] args) {\n        run();\n    }\n}`,
      correctCode: `public class Recursion {\n    public static void run(int count) {\n        if(count == 0) return;\n        run(count - 1);\n    }\n    public static void main(String[] args) {\n        run(5);\n    }\n}`,
      hint: 'What stops the method from calling itself forever?',
      explanation: 'Missing base case causes StackOverflowError. Provide a condition to terminate recursion.'
    },
    {
      id: 'j19', title: 'Switch Fallthrough', difficulty: 'Easy',
      buggyCode: `public class SwitchFall {\n    public static void main(String[] args) {\n        int day = 1;\n        switch(day) {\n            case 1: System.out.println("Mon");\n            case 2: System.out.println("Tue");\n        }\n    }\n}`,
      correctCode: `public class SwitchFall {\n    public static void main(String[] args) {\n        int day = 1;\n        switch(day) {\n            case 1: System.out.println("Mon"); break;\n            case 2: System.out.println("Tue"); break;\n        }\n    }\n}`,
      hint: 'What happens after the code for case 1 executes?',
      explanation: 'Without break statements, execution falls through to the next case.'
    },
    {
      id: 'j20', title: 'Method Overriding', difficulty: 'Medium',
      buggyCode: `class Animal {\n    void speak() { System.out.println("Animal"); }\n}\nclass Dog extends Animal {\n    void Speak() { System.out.println("Dog"); }\n}`,
      correctCode: `class Animal {\n    void speak() { System.out.println("Animal"); }\n}\nclass Dog extends Animal {\n    @Override\n    void speak() { System.out.println("Dog"); }\n}`,
      hint: 'Check the capitalization of the method name.',
      explanation: 'Speak() is capitalized, so it does not override speak(). Use @Override and match case.'
    }
  ],

  python: [
    {
      id: 'p1', title: 'List Index Sum', difficulty: 'Easy',
      buggyCode: `numbers = [10, 20, 30, 40, 50]\ntotal = 0\nfor i in range(1, len(numbers)):\n    total += numbers[i]\nprint("Sum:", total)`,
      correctCode: `numbers = [10, 20, 30, 40, 50]\ntotal = 0\nfor i in range(0, len(numbers)):\n    total += numbers[i]\nprint("Sum:", total)`,
      hint: 'What index does the loop start from?',
      explanation: 'range(1, ...) skips index 0, missing the first element. Should start from 0.'
    },
    {
      id: 'p2', title: 'Dictionary Access', difficulty: 'Easy',
      buggyCode: `student = {"name": "Alice", "age": 20}\nprint("Grade:", student["grade"])`,
      correctCode: `student = {"name": "Alice", "age": 20}\nprint("Grade:", student.get("grade", "N/A"))`,
      hint: 'What happens when you access a key that does not exist?',
      explanation: 'Accessing a non-existent key with [] raises KeyError. Use .get() with a default value.'
    },
    {
      id: 'p3', title: 'Infinite While Loop', difficulty: 'Medium',
      buggyCode: `count = 0\nwhile count < 5:\n    print(count)`,
      correctCode: `count = 0\nwhile count < 5:\n    print(count)\n    count += 1`,
      hint: 'Does the loop variable ever change?',
      explanation: 'count is never incremented, causing an infinite loop. Add count += 1 inside the loop.'
    },
    {
      id: 'p4', title: 'Function Default Argument', difficulty: 'Hard',
      buggyCode: `def add_item(item, items=[]):\n    items.append(item)\n    return items\n\nprint(add_item("a"))\nprint(add_item("b"))`,
      correctCode: `def add_item(item, items=None):\n    if items is None:\n        items = []\n    items.append(item)\n    return items\n\nprint(add_item("a"))\nprint(add_item("b"))`,
      hint: 'Mutable default arguments in Python are shared across calls.',
      explanation: 'Default mutable arguments like [] are shared between function calls. Use None and create a new list inside.'
    },
    {
      id: 'p5', title: 'Integer Division', difficulty: 'Easy',
      buggyCode: `a = 7\nb = 2\nresult = a / b\nprint("Integer division:", result)`,
      correctCode: `a = 7\nb = 2\nresult = a // b\nprint("Integer division:", result)`,
      hint: 'Which operator gives integer division in Python 3?',
      explanation: '/ gives float division (3.5). Use // for integer division (3).'
    },
    {
      id: 'p6', title: 'String Reverse Check', difficulty: 'Medium',
      buggyCode: `def is_palindrome(s):\n    reversed_s = s.reverse()\n    return s == reversed_s\n\nprint(is_palindrome("racecar"))`,
      correctCode: `def is_palindrome(s):\n    reversed_s = s[::-1]\n    return s == reversed_s\n\nprint(is_palindrome("racecar"))`,
      hint: 'Strings in Python do not have a .reverse() method.',
      explanation: 'Strings have no .reverse() method. Use slicing s[::-1] to reverse a string.'
    },
    {
      id: 'p7', title: 'Scope Error', difficulty: 'Medium',
      buggyCode: `def increment():\n    count += 1\n    return count\n\ncount = 0\nprint(increment())`,
      correctCode: `def increment():\n    global count\n    count += 1\n    return count\n\ncount = 0\nprint(increment())`,
      hint: 'Can you modify a global variable inside a function without declaring it?',
      explanation: 'Modifying a global variable inside a function requires the global keyword.'
    },
    {
      id: 'p8', title: 'List Copy Bug', difficulty: 'Hard',
      buggyCode: `original = [1, 2, [3, 4]]\ncopy = original.copy()\ncopy[2].append(5)\nprint("Original:", original)\nprint("Copy:", copy)`,
      correctCode: `import copy\noriginal = [1, 2, [3, 4]]\ndeep = copy.deepcopy(original)\ndeep[2].append(5)\nprint("Original:", original)\nprint("Copy:", deep)`,
      hint: 'What kind of copy does .copy() make for nested lists?',
      explanation: '.copy() is a shallow copy. Nested lists are still shared. Use copy.deepcopy() for independent copies.'
    },
    {
      id: 'p9', title: 'Off-by-One Range', difficulty: 'Easy',
      buggyCode: `def print_numbers(n):\n    for i in range(n):\n        print(i + 1, end=" ")\n\nprint_numbers(5)\n# Expected: 1 2 3 4 5\n# But also need to print 0`,
      correctCode: `def print_numbers(n):\n    for i in range(n + 1):\n        print(i, end=" ")\n\nprint_numbers(5)\n# Prints: 0 1 2 3 4 5`,
      hint: 'Should the range include n or n+1?',
      explanation: 'range(n) goes from 0 to n-1. To include n, use range(n+1) and print i directly.'
    },
    {
      id: 'p10', title: 'Type Error Concatenation', difficulty: 'Easy',
      buggyCode: `age = 25\nmessage = "I am " + age + " years old"\nprint(message)`,
      correctCode: `age = 25\nmessage = "I am " + str(age) + " years old"\nprint(message)`,
      hint: 'Can you concatenate a string and an integer directly?',
      explanation: 'Python cannot concatenate str and int with +. Convert age to str using str(age).'
    },
    {
      id: 'p11', title: 'Missing Self', difficulty: 'Medium',
      buggyCode: `class Dog:\n    def bark():\n        print("Woof")\n\nd = Dog()\nd.bark()`,
      correctCode: `class Dog:\n    def bark(self):\n        print("Woof")\n\nd = Dog()\nd.bark()`,
      hint: 'Instance methods must take a reference to the instance as the first argument.',
      explanation: 'Instance methods require "self" as their first parameter.'
    },
    {
      id: 'p12', title: 'Indentation Error', difficulty: 'Easy',
      buggyCode: `def check(x):\nif x > 5:\n    print("Big")`,
      correctCode: `def check(x):\n    if x > 5:\n        print("Big")`,
      hint: 'Python relies on indentation to define blocks.',
      explanation: 'Code blocks inside functions and conditionals must be indented properly.'
    },
    {
      id: 'p13', title: 'Tuple Modification', difficulty: 'Medium',
      buggyCode: `t = (1, 2, 3)\nt[0] = 5\nprint(t)`,
      correctCode: `t = (5, 2, 3)\nprint(t)`,
      hint: 'Can you modify a tuple after creating it?',
      explanation: 'Tuples are immutable. You cannot assign to their indices.'
    },
    {
      id: 'p14', title: 'File Handling', difficulty: 'Medium',
      buggyCode: `f = open("data.txt", "r")\ndata = f.read()\n# Do something with data\n# File is left open`,
      correctCode: `with open("data.txt", "r") as f:\n    data = f.read()\n# Do something with data`,
      hint: 'What is the safest way to open files in Python?',
      explanation: 'Using a "with" statement ensures the file is properly closed even if an exception occurs.'
    },
    {
      id: 'p15', title: 'Exception Syntax', difficulty: 'Easy',
      buggyCode: `try:\n    x = 1 / 0\ncatch Exception e:\n    print("Error")`,
      correctCode: `try:\n    x = 1 / 0\nexcept Exception as e:\n    print("Error")`,
      hint: 'What is the keyword for catching exceptions in Python?',
      explanation: 'Python uses "except Exception as e:" rather than "catch".'
    },
    {
      id: 'p16', title: 'String Mutability', difficulty: 'Easy',
      buggyCode: `s = "hello"\ns[0] = "H"\nprint(s)`,
      correctCode: `s = "Hello"\nprint(s)`,
      hint: 'Can you change characters in a Python string by index?',
      explanation: 'Strings are immutable in Python. You must create a new string.'
    },
    {
      id: 'p17', title: 'Equality Operator', difficulty: 'Easy',
      buggyCode: `if x = 5:\n    print("Five")`,
      correctCode: `if x == 5:\n    print("Five")`,
      hint: '= is assignment, == is comparison.',
      explanation: 'Use == for comparison in if statements.'
    },
    {
      id: 'p18', title: 'Undefined Variable', difficulty: 'Easy',
      buggyCode: `def calc():\n    print(result)\n    result = 5\ncalc()`,
      correctCode: `def calc():\n    result = 5\n    print(result)\ncalc()`,
      hint: 'Variables must be assigned before they are used.',
      explanation: 'Trying to print a variable before assigning it raises an UnboundLocalError.'
    },
    {
      id: 'p19', title: 'Set Operations', difficulty: 'Medium',
      buggyCode: `s1 = {1, 2}\ns2 = {2, 3}\nres = s1 + s2`,
      correctCode: `s1 = {1, 2}\ns2 = {2, 3}\nres = s1.union(s2)`,
      hint: 'You cannot use the + operator to join sets.',
      explanation: 'Use .union() or the | operator to combine sets.'
    },
    {
      id: 'p20', title: 'Lambda Syntax', difficulty: 'Medium',
      buggyCode: `f = lambda x: return x * 2\nprint(f(3))`,
      correctCode: `f = lambda x: x * 2\nprint(f(3))`,
      hint: 'Do lambdas need a return keyword?',
      explanation: 'Lambda functions implicitly return the expression result; "return" is a syntax error.'
    }
  ],

  c: [
    {
      id: 'c1', title: 'Missing Semicolon', difficulty: 'Easy',
      buggyCode: `#include <stdio.h>\nint main() {\n    int x = 10\n    printf("Value: %d\\n", x);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    int x = 10;\n    printf("Value: %d\\n", x);\n    return 0;\n}`,
      hint: 'Every statement in C must end with something.',
      explanation: 'Missing semicolon after int x = 10. C requires semicolons to terminate statements.'
    },
    {
      id: 'c2', title: 'Printf Format Specifier', difficulty: 'Easy',
      buggyCode: `#include <stdio.h>\nint main() {\n    float pi = 3.14159;\n    printf("Pi is: %d\\n", pi);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    float pi = 3.14159;\n    printf("Pi is: %f\\n", pi);\n    return 0;\n}`,
      hint: 'What format specifier is used for floating-point numbers?',
      explanation: '%d is for integers. Use %f for float values.'
    },
    {
      id: 'c3', title: 'Array Out of Bounds', difficulty: 'Medium',
      buggyCode: `#include <stdio.h>\nint main() {\n    int arr[5] = {1, 2, 3, 4, 5};\n    for (int i = 0; i <= 5; i++) {\n        printf("%d ", arr[i]);\n    }\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    int arr[5] = {1, 2, 3, 4, 5};\n    for (int i = 0; i < 5; i++) {\n        printf("%d ", arr[i]);\n    }\n    return 0;\n}`,
      hint: 'An array of size 5 has valid indices 0 through ___.',
      explanation: 'Using i <= 5 accesses arr[5] which is out of bounds. Use i < 5.'
    },
    {
      id: 'c4', title: 'Uninitialized Pointer', difficulty: 'Hard',
      buggyCode: `#include <stdio.h>\nint main() {\n    int *ptr;\n    *ptr = 42;\n    printf("Value: %d\\n", *ptr);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    int *ptr = (int *)malloc(sizeof(int));\n    *ptr = 42;\n    printf("Value: %d\\n", *ptr);\n    free(ptr);\n    return 0;\n}`,
      hint: 'Where does the pointer point to before you assign a value?',
      explanation: 'Dereferencing an uninitialized pointer is undefined behavior. Allocate memory with malloc first.'
    },
    {
      id: 'c5', title: 'Scanf Missing Ampersand', difficulty: 'Easy',
      buggyCode: `#include <stdio.h>\nint main() {\n    int num;\n    printf("Enter a number: ");\n    scanf("%d", num);\n    printf("You entered: %d\\n", num);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    int num;\n    printf("Enter a number: ");\n    scanf("%d", &num);\n    printf("You entered: %d\\n", num);\n    return 0;\n}`,
      hint: 'scanf needs the address of the variable.',
      explanation: 'scanf requires a pointer (address). Use &num instead of num.'
    },
    {
      id: 'c6', title: 'Switch Missing Break', difficulty: 'Medium',
      buggyCode: `#include <stdio.h>\nint main() {\n    int day = 3;\n    switch (day) {\n        case 1: printf("Monday\\n");\n        case 2: printf("Tuesday\\n");\n        case 3: printf("Wednesday\\n");\n        case 4: printf("Thursday\\n");\n        default: printf("Other\\n");\n    }\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    int day = 3;\n    switch (day) {\n        case 1: printf("Monday\\n"); break;\n        case 2: printf("Tuesday\\n"); break;\n        case 3: printf("Wednesday\\n"); break;\n        case 4: printf("Thursday\\n"); break;\n        default: printf("Other\\n"); break;\n    }\n    return 0;\n}`,
      hint: 'Without break, execution "falls through" to the next case.',
      explanation: 'Missing break statements cause fall-through. Add break after each case.'
    },
    {
      id: 'c7', title: 'String Comparison', difficulty: 'Medium',
      buggyCode: `#include <stdio.h>\nint main() {\n    char str1[] = "hello";\n    char str2[] = "hello";\n    if (str1 == str2) {\n        printf("Equal\\n");\n    } else {\n        printf("Not Equal\\n");\n    }\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\n#include <string.h>\nint main() {\n    char str1[] = "hello";\n    char str2[] = "hello";\n    if (strcmp(str1, str2) == 0) {\n        printf("Equal\\n");\n    } else {\n        printf("Not Equal\\n");\n    }\n    return 0;\n}`,
      hint: 'In C, == compares addresses of arrays, not contents.',
      explanation: '== compares pointer addresses. Use strcmp() from string.h to compare string content.'
    },
    {
      id: 'c8', title: 'Division by Zero', difficulty: 'Easy',
      buggyCode: `#include <stdio.h>\nint main() {\n    int a = 10, b = 0;\n    int result = a / b;\n    printf("Result: %d\\n", result);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    int a = 10, b = 0;\n    if (b != 0) {\n        int result = a / b;\n        printf("Result: %d\\n", result);\n    } else {\n        printf("Error: Division by zero\\n");\n    }\n    return 0;\n}`,
      hint: 'What happens when you divide by zero?',
      explanation: 'Division by zero causes undefined behavior in C. Always check the divisor before dividing.'
    },
    {
      id: 'c9', title: 'Memory Leak', difficulty: 'Hard',
      buggyCode: `#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    for (int i = 0; i < 5; i++) {\n        int *p = (int *)malloc(sizeof(int));\n        *p = i * 10;\n        printf("%d ", *p);\n    }\n    printf("\\n");\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\n#include <stdlib.h>\nint main() {\n    for (int i = 0; i < 5; i++) {\n        int *p = (int *)malloc(sizeof(int));\n        *p = i * 10;\n        printf("%d ", *p);\n        free(p);\n    }\n    printf("\\n");\n    return 0;\n}`,
      hint: 'What happens to allocated memory when you do not release it?',
      explanation: 'Memory allocated with malloc is never freed, causing a memory leak. Add free(p) after use.'
    },
    {
      id: 'c10', title: 'Return Type Mismatch', difficulty: 'Medium',
      buggyCode: `#include <stdio.h>\nint add(int a, int b) {\n    float result = a + b;\n    return result;\n}\nint main() {\n    printf("Sum: %f\\n", add(3, 4));\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nfloat add(int a, int b) {\n    float result = a + b;\n    return result;\n}\nint main() {\n    printf("Sum: %.1f\\n", add(3, 4));\n    return 0;\n}`,
      hint: 'Check if the return type matches what is actually returned and printed.',
      explanation: 'Function returns int but stores float. Change return type to float and use %f in printf.'
    },
    {
      id: 'c11', title: 'Single Quotes for Strings', difficulty: 'Easy',
      buggyCode: `#include <stdio.h>\nint main() {\n    char str[] = 'hello';\n    printf("%s", str);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    char str[] = "hello";\n    printf("%s", str);\n    return 0;\n}`,
      hint: 'In C, single quotes are for chars, double quotes for strings.',
      explanation: 'Use double quotes "" for string literals.'
    },
    {
      id: 'c12', title: 'Main Signature', difficulty: 'Easy',
      buggyCode: `#include <stdio.h>\nvoid main() {\n    printf("Hello\\n");\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    printf("Hello\\n");\n    return 0;\n}`,
      hint: 'What is the standard return type for main in C?',
      explanation: 'Standard C requires main to return int, usually returning 0 on success.'
    },
    {
      id: 'c13', title: 'Assignment vs Equality', difficulty: 'Easy',
      buggyCode: `#include <stdio.h>\nint main() {\n    int a = 5;\n    if (a = 10) {\n        printf("a is 10\\n");\n    }\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    int a = 5;\n    if (a == 10) {\n        printf("a is 10\\n");\n    }\n    return 0;\n}`,
      hint: 'Single = is assignment. What does it return?',
      explanation: '= assigns 10 to a and evaluates to true. Use == for comparison.'
    },
    {
      id: 'c14', title: 'Scanf String', difficulty: 'Medium',
      buggyCode: `#include <stdio.h>\nint main() {\n    char name[20];\n    scanf("%s", &name);\n    printf("%s\\n", name);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    char name[20];\n    scanf("%s", name);\n    printf("%s\\n", name);\n    return 0;\n}`,
      hint: 'An array name decays to a pointer.',
      explanation: 'For char arrays, the name itself is a pointer. You do not need the & operator for scanf %s.'
    },
    {
      id: 'c15', title: 'Dangling Pointer', difficulty: 'Hard',
      buggyCode: `#include <stdio.h>\nint* getNum() {\n    int x = 5;\n    return &x;\n}\nint main() {\n    int* ptr = getNum();\n    printf("%d\\n", *ptr);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\n#include <stdlib.h>\nint* getNum() {\n    int* x = malloc(sizeof(int));\n    *x = 5;\n    return x;\n}\nint main() {\n    int* ptr = getNum();\n    printf("%d\\n", *ptr);\n    free(ptr);\n    return 0;\n}`,
      hint: 'Local variables are destroyed when the function returns.',
      explanation: 'Returning a pointer to a local variable creates a dangling pointer. Allocate on the heap.'
    },
    {
      id: 'c16', title: 'For Loop Syntax', difficulty: 'Easy',
      buggyCode: `#include <stdio.h>\nint main() {\n    for(int i=0, i<5, i++) {\n        printf("%d", i);\n    }\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    for(int i=0; i<5; i++) {\n        printf("%d", i);\n    }\n    return 0;\n}`,
      hint: 'What separator is used in a for loop?',
      explanation: 'For loop parts must be separated by semicolons (;), not commas (,).'
    },
    {
      id: 'c17', title: 'String Buffer Overflow', difficulty: 'Medium',
      buggyCode: `#include <stdio.h>\n#include <string.h>\nint main() {\n    char dest[5];\n    strcpy(dest, "HelloWorld");\n    printf("%s\\n", dest);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\n#include <string.h>\nint main() {\n    char dest[15];\n    strcpy(dest, "HelloWorld");\n    printf("%s\\n", dest);\n    return 0;\n}`,
      hint: 'Is the destination array large enough?',
      explanation: 'Copying a large string into a smaller array causes buffer overflow. Increase array size.'
    },
    {
      id: 'c18', title: 'Pointer Arithmetic', difficulty: 'Medium',
      buggyCode: `#include <stdio.h>\nint main() {\n    int arr[] = {10, 20, 30};\n    int *p = arr;\n    p = p + 4;\n    printf("%d\\n", *p);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    int arr[] = {10, 20, 30};\n    int *p = arr;\n    p = p + 1;\n    printf("%d\\n", *p);\n    return 0;\n}`,
      hint: 'Adding 4 to a pointer advances it by 4 elements.',
      explanation: 'p+4 goes out of bounds. To go to the next element, just do p+1.'
    },
    {
      id: 'c19', title: 'Sizeof Array Param', difficulty: 'Hard',
      buggyCode: `#include <stdio.h>\nvoid printSize(int arr[]) {\n    printf("%lu\\n", sizeof(arr));\n}\nint main() {\n    int myArr[10];\n    printSize(myArr);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nvoid printSize(int arr[], int size) {\n    printf("%d\\n", size * sizeof(int));\n}\nint main() {\n    int myArr[10];\n    printSize(myArr, 10);\n    return 0;\n}`,
      hint: 'Arrays passed to functions decay to pointers.',
      explanation: 'sizeof(arr) in a function returns the size of a pointer, not the array. Pass size explicitly.'
    },
    {
      id: 'c20', title: 'Modifying String Literal', difficulty: 'Hard',
      buggyCode: `#include <stdio.h>\nint main() {\n    char *str = "Hello";\n    str[0] = 'h';\n    printf("%s\\n", str);\n    return 0;\n}`,
      correctCode: `#include <stdio.h>\nint main() {\n    char str[] = "Hello";\n    str[0] = 'h';\n    printf("%s\\n", str);\n    return 0;\n}`,
      hint: 'String literals are stored in read-only memory.',
      explanation: 'Modifying a string literal causes undefined behavior. Use a char array instead.'
    }
  ]
};
