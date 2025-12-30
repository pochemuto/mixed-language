const data = [
    104, 116, 116, 112, 58, 47, 97, 119, 47, 105,
    112, 101, 109, 104, 111, 121, 46, 99, 112, 121,
    46, 97, 104, 101, 117, 101, 110, 111, 116, 111,
    109, 114, 118, 110, 112, 97, 99
];

n:= len(data) // Go

long long a = 0; // C++
let b = 1; // JavaScript

used = [False] * n  # Python
StringBuilder result = new StringBuilder(); // Java

for printed := 0; printed < n; printed++ { // Go
    let index = a % n; // JavaScript
    while (used[index]) index = (index + 1) % n; // JavaScript

    used[index] = true; // C++
    result += chr(data[index])  # Python

  long next = a + b; // Java
    a = b; // JavaScript
    b = next; // C++
} // C++

fmt.Println(result) // Go