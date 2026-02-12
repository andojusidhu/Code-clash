const Question1 = {
  question: `Identify and fix the syntax errors:

#include <stdio.h>

int main()
{
    int n = 5;
    if n > 0 {
        printf("Positive number\\n")
    else
        printf("Negative number\\n")
    return 0;
}`,
  // Use key-pattern checking
  patterns: [
    "if(n>0){",          // check that parentheses added
    "printf(\"Positive number\\n\")",
    "printf(\"Negative number\\n\")",
    "else",
  ],
};

export default Question1;
