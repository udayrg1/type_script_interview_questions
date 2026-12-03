# TypeScript Interview Practice

A collection of TypeScript coding exercises focused on problem-solving
fundamentals and common interview questions. The repository is organized
as individual `.ts` files so each problem can be practiced and reviewed
independently.

## Repository Structure

``` text
typescript_interview/
├── 1_first_non_repeating_char.ts
├── 2_freq_of_char.ts
├── 3_last_non_repeating_char.ts
├── 4_word_frequency.ts
├── 5_reverse_a_string.ts
├── 6_Reverse_all_characters_preserving_whitespace.ts
├── 7_Reverse_words_in_a_sentence.ts
├── 8_rotation_check.ts
├── 9_extract_digits.ts
├── 10_count_consonants.ts
├── 11_count_vowels.ts
├── 12_1st_n_last_occurance_index.ts
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Topics Covered

  ------------------------------------------------------------------------
                           No. Exercise              Concept
  ---------------------------- --------------------- ---------------------
                             1 First non-repeating   String traversal and
                               character             character frequency

                             2 Frequency of          Counting character
                               characters            occurrences

                             3 Last non-repeating    String traversal and
                               character             frequency

                             4 Word frequency        Splitting strings and
                                                     counting words

                             5 Reverse a string      String manipulation

                             6 Reverse all           String manipulation
                               characters while      and whitespace
                               preserving whitespace handling

                             7 Reverse words in a    String splitting and
                               sentence              joining

                             8 Rotation check        String comparison and
                                                     rotation logic

                             9 Extract digits        Character checking
                                                     and extraction

                            10 Count consonants      Character
                                                     classification and
                                                     counting

                            11 Count vowels          Character checking
                                                     and counting

                            12 Find first and last   Looping and
                               occurrence indexes    conditional index
                                                     tracking
  ------------------------------------------------------------------------

## Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/)
-   npm (included with Node.js)

### Install dependencies

``` bash
npm install
```

### Run an exercise

The exact run command depends on the scripts and TypeScript runner
configured in `package.json`. Check the available scripts with:

``` bash
npm run
```

If you use the TypeScript compiler directly, compile a file with:

``` bash
npx tsc 12_1st_n_last_occurance_index.ts
```

Then run the generated JavaScript file with Node.js, if compilation
succeeds.

## TypeScript Configuration

The project includes a `tsconfig.json` configuration file. The visible
compiler settings include:

-   `module`: `nodenext`
-   `target`: `esnext`
-   `types`: `node`
-   Source maps, declaration files, and declaration maps enabled

Refer to `tsconfig.json` for the complete compiler configuration.

## Progress

Exercises are added incrementally as part of the TypeScript interview
preparation journey. Each file represents an individual problem and its
solution.

## Contributing / Practice

For each exercise:

1.  Understand the problem statement.
2.  Write the solution using TypeScript.
3.  Add comments explaining important logic.
4.  Test the solution with normal and edge-case inputs.
5.  Commit the completed exercise to Git.

------------------------------------------------------------------------

**Purpose:** Build strong TypeScript fundamentals and improve coding
problem-solving skills for technical interviews.
