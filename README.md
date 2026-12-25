<h1 align="center">🚀 CodeWars Katas Solved</h1>

Started Thursday, August 7, 2025.

I created this repo to track the Javascript solutions I have successfully submitted on codewars.com. 

I intend concentrating on the principles behind each test in order to track how the tests are organized. 

<h4><em>Note to reader</em>: To stay on this page, right-click the links below and select "Open Link in New Tab."</h4>

<h4 align="center">First Kata</h4>

My first codewars kata solution: Formatting phone numbers

[Kata Link](https://www.codewars.com/kata/525f50e3b73515a6db000b83/train/javascript)

Task: Write a function that takes an array of 10 integers (between 0 and 9) 
and returns a string representing a phone number in the format "(xxx) xxx-xxxx".
Example: ```createPhoneNumber([1,2,3,4,5,6,7,8,9,0])``` should return ```"(123) 456-7890"```.
Note: The input array will always contain exactly 10 integers.

[Solution link](js-files/phone_creator.js)

Concepts: Slicing and String concatenation.
---

<h4 align="center">Second Kata</h4>

Second Kata involves encoding duplicate characters.

[Kata Link](https://www.codewars.com/kata/54b42f9314d9229fd6000d9c)

Task: The goal of this exercise is to convert a string to a new string 
where each character in the new string is "(" if that character appears 
only once in the original string, or ")" if that character appears 
more than once in the original string. Ignore capitalization when 
determining if a character is a duplicate. 

[Solution link](js-files/duplicate_encoder.js)

Concepts: Arrays, Strings, loops.
---

<h4 align="center">Third Kata</h4>

This kata teaches list filtering. 

[Kata link](https://www.codewars.com/kata/53dbd5315a3c69eed20002dd/train/javascript)

Task: In this kata you will create a function that takes a list of non-negative 
integers and strings and returns a new list with the strings filtered out. 

Examples:

```filter_list([1,2,'a','b']) == [1,2]```

```filter_list([1,'a','b',0,15]) == [1,0,15]```

```filter_list([1,2,'aasf','1','123',123]) == [1,2,123]```

[Solution link](js-files/list_filtering.js)

Concepts: Lists, Filtering, Loops, Data Structures
---

<h4 align="center">Fourth Kata</h4>

The fourth Kata involves decimal to binary conversion. 

[Kata Link](https://www.codewars.com/kata/551f37452ff852b7bd000139/train/javascript)

Task: Implement a function that adds two numbers together and returns their sum in binary. The conversion can be done before, or after the addition. The binary number returned should be a string.

Examples: 

```1, 1 --> "10" (1 + 1 = 2 in decimal or 10 in binary)```

```5, 9 --> "1110" (5 + 9 = 14 in decimal or 1110 in binary)```

[Solution link](js-files/binary_addition.js)

Concepts: Operations with addition operator, +; binary conversion, String conversion
---

<h4 align="center"> Fifth Kata </h4>

This fifth Kata uses computational mathematics to find the quotient of a number that can 
multiply the number such that the result would be equal to summing the exponentiation 
of each digit of the number progressively with a given positive p, such that each
exponentiation starts from the leftmost digit in the number and p increases by 1 progressively. 

[Kata link](https://www.codewars.com/kata/5552101f47fc5178b1000050/solutions/javascript)

Task: given a number n, and a positive integer, p, such that when you raise each digit
in the number starting from the leftmost digit with p such that the first is raised by p, the next by p+1 and so on... on summing the exponents, you can find a k, such that the number multiplied by k is equal to the sum of the exponents. 

Examples:

```if n = 695 and p = 2, k should be 2``` 

```if n = 46288 and p = 3, k should be 51```

```if n = 123 and p = 1, there is no k to satisfy the condition, so we return -1```

[Solution link](js-files/digits_play.js)


Concepts: BigInt, Control flow (while loop, for loop), Data structures (arrays), Maths operators (modulo division, quotient division), Heuristic (sum stabilization and magnitude check)
---

<h4 align="center"> Sixth Kata </h4>

This Kata looks for the multiples of 3 or 5 below a given number threshold. For example,
if the given number is 10, the multiples of 3 or 5 are 3, 5, 6, and 9. 

[Kata link](https://www.codewars.com/kata/514b92a657cdc65150000006/javascript
)

Task: Given a number, find all multiples of 3 or 5 below it. If there number is 0
or negative, return 0. Don't double-count numbers. 

[Solution link](js-files/multiple35.js)

Concepts: Control flow - loops, if statement.
---

<h4 align="center"> Seventh Kata </h4>

This Kata's aim is for you to be able to sort strings containing words based on a 
unique number placed in the word. For example, ```3a a2m b4oy I1``` will be sorted to:
```I1 a2m 3a b4oy.``` 

[Kata link](https://www.codewars.com/kata/55c45be3b2079eccff00010f/javascript)

Task: Your task is to sort a given string. Each word in the string will contain 
a single number. This number is the position the word should have in the result.
Note: Numbers can be from 1 to 9. So 1 will be the first word (not 0).
If the input string is empty, return an empty string. The words in the input String 
will only contain valid consecutive numbers.

[Solution link](js-files/your_order.js)

Concepts: Functions, Control flow, Data structures - arrays, strings, String and number manipulation.
---

<h4 align="center"> Eighth Kata </h4>

 This kata simulates a thread. Imagine you have three tasks to run and two concurrent pools, what would be the longest time to finish all tasks? It gives you an idea of the challenge faced by programmers writing threading programs, like java. 

[Kata link](https://www.codewars.com/kata/57b06f90e298a7b53d000147/javascript)

Task: Write a thread program that calculates the longest time to run n tasks given 
k pools, or tills. 

[Solution link](js-files/threadpool.js)

Concepts: Greedy algorithm, functions - (min, max), modulus operators, Arrays, Data structures, functions, control flow.
---

<h4 align="center">Ninth Kata</h4>

Just some code using Regex to detect the contours of smiley faces. I really loved this one. 

[Kata link](https://www.codewars.com/kata/583203e6eb35d7980400002a/solutions/javascript)

Task: The basic smiley has a eyes, nose and mouth. Only the nose is optional. Your task is to detect the basic contours of a given string whether it is a smiley or not. 

[Solution link](js-files/smileyfaces.js)

Concepts: JS arrow functions, RegEx, Functions, Arrow methods.
---

<h4 align="center">Tenth Kata</h4>

I really don't understand what piglatin means but for this, maybe codewars translation, you need to move and add strings to a basic string. 

[Kata link](https://www.codewars.com/kata/520b9d2ad5c005041100000f/javascript)

Task: Given a string, take the first letter of the string, if one exists, and put it at the end of the string then modify the string by adding ay to the end after moving the first letter. Quite easy but interesting. 

[Solution link](js-files/piglatin.js)

Concepts: Arrow functions, array methods, strings.
---

<h4 align="center">Eleventh Kata</h4>

A primitive hashtag generator. Quite primitive because you just have to check for word boundaries, make the first letter of every word caps while lower casing every other letter and prefix the new sentence with a "#".

[Kata link](https://www.codewars.com/kata/52449b062fb80683ec000024/javascript)

Task Description: From a list of words passed as a string, insert # at the front, convert the first letter of every word to Caps while all others are smallish and make sure your generated hashtag is within the 140 characters boundary, inclusive. 

[Solution link](js-files/hashtaggen.js)

Concepts: Type checking, short circuit logic, Arrays, early conditionals returns, variables and reassignments along with length checks.
---
<h4 align="center">Twelfth Kata</h4>

An example of using recursion to check two arrays, nested or not, for same
structure and also same elements and not necessarily equal values of elements. Just same node and leaf structures. 

[Kata link](https://www.codewars.com/kata/520446778469526ec0000001/solutions/javascript)

Task Description: Complete the function/method (depending on the language) to return true/True when its argument is an array that has the same nesting structures and same corresponding length of nested arrays as the first array. 

[Solution link](js-files/samestructure.js)

Concepts: Adding a method to a prototype, and using this to call methods. Nested arrays recursion. Array structure comparison.  
---

<h4 align="center">Thirteenth Kata</h4>

An interesting case of looking for the trailing zeros of a factorial. The search depends on how many multiples of 5 can divide the number, then you sum up the quotients of all the multiples of 5. Quite an interesting mathematical discovery. 

[Kata link](https://www.codewars.com/kata/52f787eb172a8b4ae1000a34/javascript)

Task Description: Write a program that will calculate the number of trailing zeros in a factorial of a given number. 

[Solution link](js-files/trailingzeros.js)

Concepts: While loops. Floor functions. Differentiating a constant based on assignment in Javascript.    
---

<h4 align="center">Forteenth Kata</h4>

This intelligent exercise involves looking for a contiguous sequence in an array that gives the max sum in the array. According to the instructions for the kata, if the elements of the array are all negative, then consider the sum to be 0 and if all positive, then do the addition of all the elements. That means they expect you to anticipate mixture of numbers which makes the kata more interesting. 
[Kata link](https://www.codewars.com/kata/54521e9ec8e60bc4de000d6c/solutions/javascript)

Task Description: The maximum sum subarray problem consists in finding the maximum sum of a contiguous subsequence in an array or list of integers: for example:
```text
Input: [-2, 1, -3, 4, -1, 2, 1, -5, 4]
Output: 6 (Sum of [4, -1, 2, 1])
```

[Solution link](js-files/maxsumarrayseq.js)

Concepts: Array and array elements validation check. Looping or iterating through an array. Summarizing an array using the .reduce function. 
---

<h4 align="center">Fifteenth Kata</h4>

This Kata involves flattening a 2d array clockwise style. I did it recursively and Claude showed me an iterative interpretation. I decided to post both copies for whoever wants to study the algorithm.  

[Kata link](https://www.codewars.com/kata/521c2db8ddc89b9b7a0000c1/train/javascript)

Task Description: Given an n x n array, return the array elements arranged from outermost elements to the middle element, traveling clockwise.

```text
array = [[1,2,3],
         [4,5,6],
         [7,8,9]]
snail(array) #=> [1,2,3,6,9,8,7,4,5]
```

[Solution link - Recursive version](js-files/snail-recursive.js).
[Solution link - Iterative version](js-files/snail-iterative.js).

Concepts: Recursion. Iterative. Array destructuring and pushing destructured array to another array.  
---

<h4 align="center">Sixteenth Kata</h4>

At K8 we learned how the place value system of numbers worked. Now we get to use them ourselves. In this kata challenge, we are given a number in words, our work is to convert it to a number based on their place values. Enjoy!

[Kata link](https://www.codewars.com/kata/525c7c5ab6aecef16e0001a5/solutions/javascript)

Task Description: In this kata we want to convert a string into an integer. The strings simply represent the numbers in words.

Examples:

```text
"one" => 1
"twenty" => 20
"two hundred forty-six" => 246
"seven hundred eighty-three thousand nine hundred and nineteen" => 783919
```

Additional Notes:

```text
The minimum number is "zero" (inclusively)
The maximum number, which must be supported is 1 million (inclusively)
The "and" in e.g. "one hundred and twenty-four" is optional, in some cases it's present and in others it's not
All tested numbers are valid, you don't need to validate them.
```


[Solution link](js-files/parseInt.js).

Concepts: Use of Numeric separators (1_000_000 for million). String parsing to Int. Accumulation. Array Indexing. Iteration. Regular Expressions. Object lookups. Variable scopes and mutability.
---

<h4 align="center">Seventeenth Kata</h4>

IPv4 addresses are in blocks of 4 octets and to find the span or range between two addresses we have to use the base-256 odometer formula for that. This kata requires removing the last address of the right IPv4 address, so it was done. 

[Kata link](https://www.codewars.com/kata/526989a41034285187000de4/solutions/javascript)

Task Description: Implement a function that receives two IPv4 addresses, and returns the number of addresses between them (including the first one, excluding the last one).

All inputs will be valid IPv4 addresses in the form of strings. The last address will always be greater than the first one.

```text
* With input "10.0.0.0", "10.0.0.50"  => return   50 
* With input "10.0.0.0", "10.0.1.0"   => return  256 
* With input "20.0.0.10", "20.0.1.0"  => return  246
```

[Solution link](js-files/ipv4Between.js).

Concepts: Input Validation. Parsing and processing strings. Regex pattern checks. Loops and accumulators. Number conversion and positional notation. 
---
<h4 align="center">Eighteenth Kata</h4>

This kata involves merging overlapping ranges into a contiguous one and finding out the sums of all non-overlapping ranges left when an array of ranges as pairs is passed to the function. 

[Kata link](https://www.codewars.com/kata/52b7ed099cdc285c300001cd/solutions/javascript)

Task Description: Write a function called sumIntervals/sum_intervals that accepts an array of intervals, and returns the sum of all the interval lengths. Overlapping intervals should only be counted once.

Intervals

Intervals are represented by a pair of integers in the form of an array. The first value of the interval will always be less than the second value. Interval example: [1, 5] is an interval from 1 to 5. The length of this interval is 4.

Overlapping Intervals

List containing overlapping intervals:
```text
[
   [1, 4],
   [7, 10],
   [3, 5]
]
```

The sum of the lengths of these intervals is 7. Since [1, 4] and [3, 5] overlap, we can treat the interval as [1, 5], which has a length of 4.

Examples:
```text

sumIntervals( [
   [1, 2],
   [6, 10],
   [11, 15]
] ) => 9

sumIntervals( [
   [1, 4],
   [7, 10],
   [3, 5]
] ) => 7

sumIntervals( [
   [1, 5],
   [10, 20],
   [1, 6],
   [16, 19],
   [5, 11]
] ) => 19

sumIntervals( [
   [0, 20],
   [-100000000, 10],
   [30, 40]
] ) => 100000030
```

Tests with large intervals

Your algorithm should be able to handle large intervals. All tested intervals are subsets of the range [-1000000000, 1000000000].

[Solution link](js-files/sumintervals.jsjs).

Concepts: Destructuring arrays. Using .reduce and .map to summarize and select array elements. Sorting an array in place. 
---

<h4 align="center">Nineteenth Kata</h4>

This kata teaches 4 different skills at once: understanding how to parse and detect sequentially decreasing and sequentially increasing numbers, detect Palindromes and also numbers which have only the same digits in all its positions. Also, quite known to you by now, how to find out if a number is in an array. 

[Kata link](https://www.codewars.com/kata/52c4dd683bfd3b434c000292/solutions/javascript)

Task Description: 
> "7777...8?!??!", exclaimed Bob, "I missed it again! Argh!" Every time there's an interesting number coming up, he notices and then promptly forgets. Who doesn't like catching those one-off interesting mileage numbers?"
>

Let's make it so Bob never misses another interesting number. We've hacked into his car's computer, and we have a box hooked up that reads mileage numbers. We've got a box glued to his dash that lights up yellow or green depending on whether it receives a 1 or a 2 (respectively).

It's up to you, intrepid warrior, to glue the parts together. Write the function that parses the mileage number input, and returns a 2 if the number is "interesting" (see below), a 1 if an interesting number occurs within the next two miles, or a 0 if the number is not interesting.

Note: In Haskell, we use No, Almost and Yes instead of 0, 1 and 

2. "Interesting" Numbers

Interesting numbers are 3-or-more digit numbers that meet one or more of the following criteria:
```text
1.  Any digit followed by all zeros: 100, 90000
2.  Every digit is the same number: 1111
3.  The digits are sequential, incementing†: 1234
4.  The digits are sequential, decrementing‡: 4321
5.  The digits are a palindrome: 1221 or 73837
6.  The digits match one of the values in the awesomePhrases array
7.  † For incrementing sequences, 0 should come after 9, and not before 1, as in 7890.
8.  ‡ For decrementing sequences, 0 should come after 1, and not before 9, as in 3210.
```

So, you should expect these inputs and outputs:

```text

// "boring" numbers
isInteresting(3, [1337, 256]);    // 0
isInteresting(3236, [1337, 256]); // 0

// progress as we near an "interesting" number
isInteresting(11207, []); // 0
isInteresting(11208, []); // 0
isInteresting(11209, []); // 1
isInteresting(11210, []); // 1
isInteresting(11211, []); // 2

// nearing a provided "awesome phrase"
isInteresting(1335, [1337, 256]); // 1
isInteresting(1336, [1337, 256]); // 1
isInteresting(1337, [1337, 256]); // 2
```

Error Checking
1. A number is only interesting if it is greater than 99!
2. Input will always be an integer greater than 0, and less than 1,000,000,000.
3. The awesomePhrases array will always be provided, and will always be an array, but may be empty. (Not everyone thinks numbers spell funny words...)
4. You should only ever output 0, 1, or 2.




[Solution link](/js-files/isinteresting.js).


Concepts:  Palindrome checks. Sequential numbers check, whether increasing or decreasing. Numbers with same digits check. Finding numbers in an array. 
---
<h4 align="center">Twentiethth Kata</h4>

In this Kata, you have to count how many ways, given an integer n, you can make, starting from integer 1, sums that equal to n. If n is 1, only 1 way, that is 1 itself. If n is 2, 2 ways, 1+1 and 2. If n is 3, 3 ways, 1+1+1, 1+2 and 3.

[Kata link](https://www.codewars.com/kata/52ec24228a515e620b0005ef/solutions/javascript)

Task Description: 

How many ways can you make the sum of a number?

From wikipedia: [Partition - Number Theory](https://en.wikipedia.org/wiki/Partition_(number_theory))

>In number theory and combinatorics, a partition of a positive integer n, also called an integer partition, is a way of writing n as a sum of positive integers. Two sums that differ only in the order of their summands are considered the same partition. If order matters, the sum becomes a composition. For example, 4 can be partitioned in five distinct ways:>

```text
4
3 + 1
2 + 2
2 + 1 + 1
1 + 1 + 1 + 1
```
Basic Examples:

```text
sum(1) // 1
sum(2) // 2  -> 1+1 , 2
sum(3) // 3 -> 1+1+1, 1+2, 3
sum(4) // 5 -> 1+1+1+1, 1+1+2, 1+3, 2+2, 4
sum(5) // 7 -> 1+1+1+1+1, 1+1+1+2, 1+1+3, 1+2+2, 1+4, 5, 2+3

sum(10) // 42
```

Explosive

```text
sum(50) // 204226
sum(80) // 15796476
sum(100) // 190569292

```

[Solution link](/js-files/sum.js).


Concepts: Number Theory. Nested loops. 
---
