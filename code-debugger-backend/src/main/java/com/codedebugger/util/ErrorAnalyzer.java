package com.codedebugger.util;

import org.springframework.stereotype.Component;

@Component
public class ErrorAnalyzer {

    public String explainError(String error) {

        if (error == null || error.isBlank()) {
            return "No errors found.";
        }

        if (error.contains("ArithmeticException")) {
            return "You are dividing a number by zero.";
        }

        if (error.contains("NullPointerException")) {
            return "An object is being used before it is created.";
        }

        if (error.contains("ArrayIndexOutOfBoundsException")) {
            return "You are trying to access an array element outside its valid range.";
        }

        if (error.contains("cannot find symbol")) {
            return "A variable, method, or class name is incorrect or missing.";
        }

        if (error.contains("';' expected")) {
            return "A semicolon (;) is missing.";
        }

        return "Unknown error. Please check your code.";
    }

}