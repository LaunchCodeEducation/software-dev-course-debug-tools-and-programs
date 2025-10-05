# 🛠️ Debugging Practice: E-Commerce Application

## 🎯 Objective

Students will apply **debugging tools and strategies** to identify and fix errors in a pre-written JavaScript application.

This exercise emphasizes using:

- The **Console**
- The **Sources tab**
- The **`debugger` statement**
- Practical strategies like **isolating problematic code** and **testing edge cases**

---

## 🛒 Scenario

You are tasked with debugging a simple **JavaScript application** for an **e-commerce platform**.

The application is supposed to:

- Calculate the **total price** of items in a shopping cart
- Apply **discounts**
- Generate a **receipt**

Unfortunately, the application has several bugs that are causing it to malfunction.

---

## 🧩 Your Task

You will:

- 🐛 **Identify and fix errors** using browser developer tools
- 🔍 **Analyze error messages and the call stack** for clues
- 🧪 **Test edge cases** to make sure the program behaves correctly in different scenarios

---

## 🖥️ Instructions

### 1. Set Up the Debugging Environment

- Open the project’s `index.html` file in your **browser**
- Launch **Developer Tools** using:
  - `F12`, or  
  - `Ctrl+Shift+I` (Windows) / `Cmd+Option+I` (Mac)
  
From there, use the **Console**, **Sources tab**, and **debugger statements** to investigate and fix issues in the JavaScript code.

---

Let me know if you'd like to add starter files, error clues, or a checklist of bugs to find!
---
1. Document the errors you found and how you fixed them in comments
within your GitHub Repo.
After installing the breakpoints according to the instructions, I found a TypeError in cart.js file on line 9. I changed from <= to < because ssing <= means the loop runs one extra time, causing cartItems[i] to be undefined on the last iteration. After I fixed this, the calculation turned out correct. The total is 1700, after 20% discount, it's now 1360.
Next, I added the debugger statement inside a loop for calculateTotal function on line 11 and ran it in dev tools. As soon as the browser hit the debugger statement, it paused the execution and showed me the variable values. Once I tried an edge case by changing the discountRate to 1, the total became 0.


○ Explain how debugging tools helped you locate and resolve issues in
comments within your GitHub Repo.
Both the breakpoints and the debugger helped highlight the issues in the comments, making it easier to fix the code one step at a time.