// This file contains intentional ESLint violations for learning purposes
import React from "react"  // Wrong quote style

// Unused import to trigger no-unused-vars
import { useState } from 'react'

// Wrong indentation and multiple empty lines
function    BadExample() {
console.log("This will trigger a warning")  // Wrong quotes and console.log warning


    // Inconsistent indentation
  const badlyIndentedCode = true;

  // Function declaration instead of expression (violates func-style)
  function innerFunction() {
    return null
  }  // Missing semicolon

  return (
    <div>
      Bad Example Component
    </div>
  )  // Missing semicolon
}

export default BadExample