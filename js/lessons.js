// Job Corps SQL course - 22 comprehensive lessons with improved pedagogy
export function getLessons() {
    return [
        // 1. Intro
        {
            id: 1,
            title: 'Why Learn SQL?',
            subtitle: 'Exploring Data with SQL',
            time: '',
            contentHtml: `
                <h1>WHY LEARN SQL?</h1>
                <h2>Exploring Data with SQL</h2>
                <div class="lesson-text">
                    <p><strong>SQL</strong> (Structured Query Language) is how we talk to databases. Think of it as the language that lets you ask questions about data and get answers.</p>
                    <p>A <strong>database</strong> is like a digital filing cabinet that stores information in organized tables. Each <strong>table</strong> has rows (records) and columns (fields), similar to a spreadsheet but much more powerful.</p>
                    <p>With SQL, you can:</p>
                    <ul class="lesson-list">
                        <li><strong>SELECT</strong> specific data you want to see</li>
                        <li><strong>FILTER</strong> data to find exactly what you need</li>
                        <li><strong>SORT</strong> results in any order</li>
                        <li><strong>COMBINE</strong> information from multiple tables</li>
                        <li><strong>CALCULATE</strong> statistics and summaries</li>
                    </ul>
                    <p>In this course, we'll work with a realistic database containing tables like <code>browse</code> (website visits), <code>checkout</code> (purchase attempts), <code>purchase</code> (completed sales), <code>users</code>, <code>orders</code>, <code>products</code>, and <code>employees</code>.</p>
                    <p><strong>Why is SQL important?</strong> Almost every business uses databases to store customer information, sales data, inventory, and more. SQL skills are highly valued in data analysis, business intelligence, and software development careers.</p>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Identify tables, rows and columns in a dataset</li>
                        <li>Run your first query to inspect raw data</li>
                        <li>Develop a habit of reading results like a data analyst</li>
                    </ul>

                    <h3>Mental model</h3>
                    <p>A query is a <em>recipe</em>: <code>SELECT</code> chooses ingredients (columns), <code>FROM</code> picks the pantry (table). Later lessons add filtering, grouping and sorting.</p>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Forgetting a semicolon <code>;</code></li>
                        <li>Mistyping table/column names</li>
                        <li>Using quotes incorrectly (strings need single quotes)</li>
                    </ul>

                    <h3>Try next (optional)</h3>
                    <div class="code-example"><pre><code>-- Explore the latest 5 visits
SELECT *
FROM browse
ORDER BY visit_date DESC
LIMIT 5;

-- Inspect a different table
SELECT *
FROM users
LIMIT 10;</code></pre></div>
                </div>
            `,
            expectedQuery: 'SELECT *\nFROM browse\nLIMIT 10;',
            instructions: 'Let\'s start by exploring the data! Run this query to see the first 10 website visits from our database.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What is SQL used for?',
                    options: [
                        'Creating websites',
                        'Talking to databases and getting data',
                        'Designing graphics',
                        'Writing documents'
                    ],
                    correctIndex: 1,
                    explanation: 'SQL (Structured Query Language) is how we communicate with databases to retrieve and manage data.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In a database, what is a table similar to?',
                    options: [
                        'A text file',
                        'An image',
                        'A spreadsheet with rows and columns',
                        'A video file'
                    ],
                    correctIndex: 2,
                    explanation: 'Tables organize data in rows (records) and columns (fields), just like a spreadsheet!'
                }
            ]
        },
        // 2. SELECT columns
        {
            id: 2,
            title: 'SELECT Columns',
            subtitle: 'Picking Specific Columns',
            time: '',
            contentHtml: `
                <h1>SELECT Columns</h1>
                <h2>Retrieve only what you need</h2>
                <div class="lesson-text">
                    <p>When you use <code>SELECT *</code>, you get ALL columns from a table. But often you only need specific information. This is like asking for "everything" vs. asking for "just the names and phone numbers."</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">Column Selection Visual</div>
                        <div style="text-align: center;">
                            <div class="table-visual">
                                <div class="table-visual-header">users table</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">id</div>
                                    <div class="table-visual-cell header highlighted">name</div>
                                    <div class="table-visual-cell header highlighted">email</div>
                                    <div class="table-visual-cell header">age</div>
                                    <div class="table-visual-cell header">department</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell removed">1</div>
                                    <div class="table-visual-cell highlighted">Alice</div>
                                    <div class="table-visual-cell highlighted">alice@...</div>
                                    <div class="table-visual-cell removed">25</div>
                                    <div class="table-visual-cell removed">Engineering</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell removed">2</div>
                                    <div class="table-visual-cell highlighted">Bob</div>
                                    <div class="table-visual-cell highlighted">bob@...</div>
                                    <div class="table-visual-cell removed">30</div>
                                    <div class="table-visual-cell removed">Marketing</div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ SELECT name, email</div>
                            <div class="table-visual">
                                <div class="table-visual-header">Result</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header highlighted">name</div>
                                    <div class="table-visual-cell header highlighted">email</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Alice</div>
                                    <div class="table-visual-cell">alice@...</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Bob</div>
                                    <div class="table-visual-cell">bob@...</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <p><strong>Why be specific?</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Performance:</strong> Less data = faster queries</li>
                        <li><strong>Clarity:</strong> Easier to understand your results</li>
                        <li><strong>Security:</strong> Don't expose sensitive data unnecessarily</li>
                    </ul>
                    <p><strong>Syntax:</strong> List the columns you want, separated by commas:</p>
                    <div class="code-example"><pre><code>SELECT name, email\nFROM users;</code></pre></div>
                    <p><strong>Real-world example:</strong> If you're building a contact list, you probably want names and emails, but not internal user IDs or password hashes.</p>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Choose only the columns that answer your question</li>
                        <li>Use table aliases in later lessons to keep queries readable</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Writing <code>SELECT name email</code> (missing comma)</li>
                        <li>Using a column that doesn't exist in the table</li>
                    </ul>

                    <h3>Try next (optional)</h3>
                    <div class="code-example"><pre><code>-- Add a third column
SELECT name, email, department\nFROM users;\n
-- Reorder columns
SELECT email, name\nFROM users;</code></pre></div>
                </div>
            `,
            expectedQuery: 'SELECT name, email\nFROM users;',
            instructions: 'Get just the names and emails from the users table. This is more efficient than selecting all columns.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does SELECT * do?',
                    options: [
                        'Selects everything in the database',
                        'Selects all columns from a table',
                        'Deletes all data',
                        'Creates a new table'
                    ],
                    correctIndex: 1,
                    explanation: 'The * (asterisk) means "all columns". So SELECT * returns every column from the table.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Why is it better to select specific columns instead of using *?',
                    options: [
                        'It makes the query look prettier',
                        'It\'s faster and only shows what you need',
                        'It deletes unnecessary data',
                        'It creates backups automatically'
                    ],
                    correctIndex: 1,
                    explanation: 'Selecting specific columns is more efficient (less data to process) and makes your results clearer and more focused.'
                }
            ]
        },
        // 3. WHERE clause
        {
            id: 3,
            title: 'WHERE Clause',
            subtitle: 'Filtering Rows',
            time: '',
            contentHtml: `
                <h1>WHERE Clause</h1>
                <h2>Filtering rows by conditions</h2>
                <div class="lesson-text">
                    <p>The <code>WHERE</code> clause is like a filter or search function. It lets you narrow down your results to only the rows that meet specific criteria.</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">WHERE Filtering Visual</div>
                        <div style="text-align: center;">
                            <div class="table-visual">
                                <div class="table-visual-header">products (all rows)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">name</div>
                                    <div class="table-visual-cell header">price</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell removed">Laptop</div>
                                    <div class="table-visual-cell removed">50</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Phone</div>
                                    <div class="table-visual-cell highlighted">150</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Tablet</div>
                                    <div class="table-visual-cell highlighted">200</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell removed">Mouse</div>
                                    <div class="table-visual-cell removed">25</div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ WHERE price > 100</div>
                            <div class="table-visual">
                                <div class="table-visual-header">Filtered Result</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">name</div>
                                    <div class="table-visual-cell header">price</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Phone</div>
                                    <div class="table-visual-cell highlighted">150</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Tablet</div>
                                    <div class="table-visual-cell highlighted">200</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <p><strong>Think of it like this:</strong> Instead of looking at every product in a store, you might say "show me only products over $100" or "show me only red items."</p>
                    <p><strong>Common comparison operators:</strong></p>
                    <ul class="lesson-list">
                        <li><code>=</code> equals (exact match)</li>
                        <li><code>!=</code> or <code>&lt;&gt;</code> not equals</li>
                        <li><code>&gt;</code> greater than</li>
                        <li><code>&gt;=</code> greater than or equal</li>
                        <li><code>&lt;</code> less than</li>
                        <li><code>&lt;=</code> less than or equal</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Find users in a specific department: <code>WHERE department = 'Engineering'</code></li>
                        <li>Find expensive products: <code>WHERE price > 500</code></li>
                        <li>Find recent orders: <code>WHERE order_date >= '2024-01-01'</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Combine column, operator, and value confidently</li>
                        <li>Choose correct data types (strings in quotes, numbers without)</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Using <code>WHERE price = NULL</code> (use <code>IS NULL</code> instead)</li>
                        <li>Comparing strings without quotes</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT name, price\nFROM products\nWHERE price > 100;',
            instructions: 'Find products that cost more than $100. This is like asking "show me only the expensive items."',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does the WHERE clause do?',
                    options: [
                        'Selects which columns to display',
                        'Filters rows based on a condition',
                        'Sorts the results',
                        'Creates a new table'
                    ],
                    correctIndex: 1,
                    explanation: 'WHERE acts like a filter, showing only rows that meet your specified condition.'
                },
                {
                    type: 'multiple-choice',
                    question: 'In WHERE price > 100, what will the query return?',
                    options: [
                        'All products',
                        'Products that cost exactly $100',
                        'Products that cost more than $100',
                        'Products that cost $100 or less'
                    ],
                    correctIndex: 2,
                    explanation: 'The > symbol means "greater than", so it returns products with price greater than 100.'
                }
            ]
        },
        // 4. Logical operators (AND, OR, BETWEEN)
        {
            id: 4,
            title: 'Logical Operators',
            subtitle: 'AND, OR, BETWEEN',
            time: '',
            contentHtml: `
                <h1>Logical Operators</h1>
                <h2>AND, OR, BETWEEN</h2>
                <div class="lesson-text">
                    <p>Real-world questions often need multiple conditions. Think of it like online shopping filters: "Show me electronics under $200" or "Find products from Apple OR Samsung."</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">AND vs OR Visual</div>
                        <div style="display: flex; justify-content: space-around; flex-wrap: wrap;">
                            <div style="text-align: center; margin: 10px;">
                                <div style="font-weight: bold; margin-bottom: 8px; color: #007acc;">AND - Both conditions must be true</div>
                                <div style="background: #e3f2fd; padding: 15px; border-radius: 8px; border: 2px solid #007acc;">
                                    <div style="margin: 5px; padding: 8px; background: #fff3cd; border-radius: 4px;">Category = 'Electronics'</div>
                                    <div style="margin: 5px; font-weight: bold; color: #007acc;">AND</div>
                                    <div style="margin: 5px; padding: 8px; background: #fff3cd; border-radius: 4px;">Price < 200</div>
                                    <div style="margin-top: 10px; font-size: 12px;">Result: Only rows matching BOTH</div>
                                </div>
                            </div>
                            <div style="text-align: center; margin: 10px;">
                                <div style="font-weight: bold; margin-bottom: 8px; color: #28a745;">OR - Either condition can be true</div>
                                <div style="background: #d4edda; padding: 15px; border-radius: 8px; border: 2px solid #28a745;">
                                    <div style="margin: 5px; padding: 8px; background: #fff3cd; border-radius: 4px;">Brand = 'Apple'</div>
                                    <div style="margin: 5px; font-weight: bold; color: #28a745;">OR</div>
                                    <div style="margin: 5px; padding: 8px; background: #fff3cd; border-radius: 4px;">Brand = 'Samsung'</div>
                                    <div style="margin-top: 10px; font-size: 12px;">Result: Rows matching EITHER</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p><strong>Logical operators explained:</strong></p>
                    <ul class="lesson-list">
                        <li><code>AND</code> - ALL conditions must be true (like "must be red AND under $50")</li>
                        <li><code>OR</code> - ANY condition can be true (like "red OR blue OR green")</li>
                        <li><code>BETWEEN</code> - matches values in a range (like "age BETWEEN 18 AND 65")</li>
                    </ul>
                    <p><strong>BETWEEN is inclusive:</strong></p>
                    <ul class="lesson-list">
                        <li><code>price BETWEEN 10 AND 20</code> includes both 10 and 20</li>
                        <li>Equivalent to: <code>price >= 10 AND price <= 20</code></li>
                        <li>Works with dates, numbers, and text (alphabetical order)</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Find premium electronics: <code>WHERE category = 'Electronics' AND price > 500</code></li>
                        <li>Find mid-range products: <code>WHERE price BETWEEN 100 AND 500</code></li>
                        <li>Find recent orders: <code>WHERE order_date BETWEEN '2024-01-01' AND '2024-12-31'</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Combine multiple conditions with AND/OR</li>
                        <li>Use BETWEEN for range queries</li>
                        <li>Understand operator precedence (AND comes before OR)</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Forgetting parentheses when mixing AND/OR</li>
                        <li>Using BETWEEN with strings incorrectly</li>
                    </ul>
                </div>
            `,
            expectedQuery: "SELECT name, category, price\nFROM products\nWHERE category = 'Electronics' AND price BETWEEN 100 AND 500;",
            instructions: 'Find electronics products priced between $100 and $500. This combines category filtering with a price range using BETWEEN.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does the AND operator do?',
                    options: [
                        'Returns rows matching either condition',
                        'Returns rows matching both conditions',
                        'Returns all rows',
                        'Deletes matching rows'
                    ],
                    correctIndex: 1,
                    explanation: 'AND requires ALL conditions to be true. Both conditions must match for a row to be returned.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What does BETWEEN 100 AND 500 include?',
                    options: [
                        'Only 100 and 500',
                        'Values from 101 to 499',
                        'Values from 100 to 500 inclusive',
                        'Values less than 100 or more than 500'
                    ],
                    correctIndex: 2,
                    explanation: 'BETWEEN is inclusive - it includes both the start value (100) and end value (500).'
                }
            ]
        },
        // 5. List and pattern matching (IN, LIKE)
        {
            id: 5,
            title: 'List and Pattern Matching',
            subtitle: 'IN, LIKE',
            time: '',
            contentHtml: `
                <h1>List and Pattern Matching</h1>
                <h2>IN and LIKE Operators</h2>
                <div class="lesson-text">
                    <p>The <code>IN</code> operator checks if a value matches any item in a list. The <code>LIKE</code> operator matches patterns in text.</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">IN Operator Visual</div>
                        <div style="text-align: center;">
                            <div class="table-visual">
                                <div class="table-visual-header">Checking: department IN ('Engineering', 'Sales')</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">name</div>
                                    <div class="table-visual-cell header">department</div>
                                    <div class="table-visual-cell header">Match?</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Alice</div>
                                    <div class="table-visual-cell highlighted">Engineering</div>
                                    <div class="table-visual-cell" style="background-color: #d4edda;">✓ YES</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell removed">Bob</div>
                                    <div class="table-visual-cell removed">Marketing</div>
                                    <div class="table-visual-cell" style="background-color: #f8d7da;">✗ NO</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Carol</div>
                                    <div class="table-visual-cell highlighted">Sales</div>
                                    <div class="table-visual-cell" style="background-color: #d4edda;">✓ YES</div>
                                </div>
                            </div>
                            <div style="margin-top: 10px; font-size: 12px; color: #666;">IN checks if value is in the list - cleaner than multiple ORs</div>
                        </div>
                    </div>
                    <p><strong>LIKE operator:</strong></p>
                    <ul class="lesson-list">
                        <li><code>LIKE</code> - pattern matching with wildcards</li>
                        <li><code>%</code> matches any characters (like "John%" finds "John", "Johnny", "Johnson")</li>
                        <li><code>_</code> matches exactly one character (like "J_n" finds "Jon", "Jan", "Jen")</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Find users in major departments: <code>WHERE department IN ('Engineering', 'Marketing', 'Sales')</code></li>
                        <li>Find emails from Gmail: <code>WHERE email LIKE '%@gmail.com'</code></li>
                        <li>Find products starting with "Pro": <code>WHERE name LIKE 'Pro%'</code></li>
                        <li>Find 3-letter codes: <code>WHERE code LIKE '___'</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Use IN for multiple value matching</li>
                        <li>Master LIKE wildcards (% and _)</li>
                        <li>Know when to choose IN vs multiple ORs</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Using LIKE without quotes or wildcards</li>
                        <li>Confusing % and _ wildcards</li>
                    </ul>
                </div>
            `,
            expectedQuery: "SELECT name, email\nFROM users\nWHERE department IN ('Engineering', 'Marketing', 'Sales');",
            instructions: 'Find users from major departments. The IN operator makes it easy to check multiple values at once.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does the IN operator do?',
                    options: [
                        'Checks if a value matches any item in a list',
                        'Checks if a value is NULL',
                        'Sorts the results',
                        'Joins two tables'
                    ],
                    correctIndex: 0,
                    explanation: 'IN checks if a column\'s value matches ANY of the values in the list. It\'s a shorthand for multiple OR conditions.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What is LIKE used for?',
                    options: [
                        'Exact string matching',
                        'Pattern matching with wildcards',
                        'Number comparisons',
                        'Date filtering'
                    ],
                    correctIndex: 1,
                    explanation: 'LIKE performs pattern matching using % (any characters) and _ (single character) wildcards.'
                }
            ]
        },
        // 6. NULL handling
        {
            id: 6,
            title: 'NULLs',
            subtitle: 'Missing Values',
            time: '',
            contentHtml: `
                <h1>Working with NULLs</h1>
                <h2>Handling Missing Data</h2>
                <div class="lesson-text">
                    <p><code>NULL</code> represents missing or unknown data. It's not zero, not empty string, not false - it's literally "no value."</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">NULL vs Other Values</div>
                        <div style="display: flex; justify-content: space-around; flex-wrap: wrap; text-align: center;">
                            <div style="margin: 10px; padding: 15px; background: #f8d7da; border: 2px solid #dc3545; border-radius: 8px; min-width: 150px;">
                                <div style="font-weight: bold; margin-bottom: 8px;">NULL</div>
                                <div style="font-size: 13px;">No value</div>
                                <div style="font-size: 13px;">Unknown</div>
                                <div style="font-size: 13px;">Not provided</div>
                            </div>
                            <div style="margin: 10px; padding: 15px; background: #fff3cd; border: 2px solid #ffc107; border-radius: 8px; min-width: 150px;">
                                <div style="font-weight: bold; margin-bottom: 8px;">0 (zero)</div>
                                <div style="font-size: 13px;">Numeric value</div>
                                <div style="font-size: 13px;">Known to be zero</div>
                                <div style="font-size: 13px;">Can do math with it</div>
                            </div>
                            <div style="margin: 10px; padding: 15px; background: #e3f2fd; border: 2px solid #007acc; border-radius: 8px; min-width: 150px;">
                                <div style="font-weight: bold; margin-bottom: 8px;">'' (empty string)</div>
                                <div style="font-size: 13px;">Text value</div>
                                <div style="font-size: 13px;">Known to be empty</div>
                                <div style="font-size: 13px;">Has length of 0</div>
                            </div>
                        </div>
                        <div style="margin-top: 15px; padding: 10px; background: #fff3cd; border-radius: 6px;">
                            <strong>⚠️ Important:</strong> Use <code>IS NULL</code> not <code>= NULL</code> (won't work!)
                        </div>
                    </div>
                    <p><strong>Why NULLs matter:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Data integrity:</strong> Distinguishes between "not provided" and "zero"</li>
                        <li><strong>Calculations:</strong> NULL + anything = NULL</li>
                        <li><strong>Filtering:</strong> Need special operators to find NULLs</li>
                    </ul>
                    <p><strong>NULL operators:</strong></p>
                    <ul class="lesson-list">
                        <li><code>IS NULL</code> - finds missing values</li>
                        <li><code>IS NOT NULL</code> - finds non-missing values</li>
                        <li><strong>Never use:</strong> <code>= NULL</code> or <code>!= NULL</code> (these don't work!)</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Find users without email addresses: <code>WHERE email IS NULL</code></li>
                        <li>Find products with prices: <code>WHERE price IS NOT NULL</code></li>
                        <li>Count non-null values: <code>COUNT(email)</code> (ignores NULLs)</li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Distinguish NULL from other "empty" values</li>
                        <li>Use IS NULL and IS NOT NULL correctly</li>
                        <li>Understand how NULLs affect calculations</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Using <code>= NULL</code> instead of <code>IS NULL</code></li>
                        <li>Forgetting that NULL + anything = NULL</li>
                    </ul>
                </div>
            `,
            expectedQuery: "SELECT name, email\nFROM users\nWHERE email IS NULL;",
            instructions: 'Find users who haven\'t provided their email address. This helps identify incomplete customer profiles.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'How do you check for missing values in SQL?',
                    options: [
                        'WHERE column = NULL',
                        'WHERE column IS NULL',
                        'WHERE column == NULL',
                        'WHERE column EQUALS NULL'
                    ],
                    correctIndex: 1,
                    explanation: 'NULL represents missing data. You must use IS NULL or IS NOT NULL - you cannot use = or != with NULL.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What does NULL represent?',
                    options: [
                        'The number zero',
                        'An empty string',
                        'Missing or unknown data',
                        'False'
                    ],
                    correctIndex: 2,
                    explanation: 'NULL represents missing, unknown, or not applicable data - it\'s different from zero or empty strings.'
                }
            ]
        },
        // 7. ORDER BY
        {
            id: 7,
            title: 'ORDER BY',
            subtitle: 'Sorting Results',
            time: '',
            contentHtml: `
                <h1>Sorting Results</h1>
                <h2>ORDER BY</h2>
                <div class="lesson-text">
                    <p><code>ORDER BY</code> sorts your results in ascending (ASC) or descending (DESC) order. Think of it like organizing a list alphabetically or by date.</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">ORDER BY Sorting Visual</div>
                        <div style="text-align: center;">
                            <div class="table-visual">
                                <div class="table-visual-header">Unsorted Data</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">name</div>
                                    <div class="table-visual-cell header">salary</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Carol</div>
                                    <div class="table-visual-cell">55000</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Alice</div>
                                    <div class="table-visual-cell">85000</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Bob</div>
                                    <div class="table-visual-cell">70000</div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ ORDER BY salary DESC</div>
                            <div class="table-visual">
                                <div class="table-visual-header">Sorted Result (Highest to Lowest)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">name</div>
                                    <div class="table-visual-cell header">salary</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Alice</div>
                                    <div class="table-visual-cell highlighted">85000</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Bob</div>
                                    <div class="table-visual-cell">70000</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Carol</div>
                                    <div class="table-visual-cell">55000</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <p><strong>Sorting options:</strong></p>
                    <ul class="lesson-list">
                        <li><code>ASC</code> - ascending order (A-Z, 1-10, oldest to newest)</li>
                        <li><code>DESC</code> - descending order (Z-A, 10-1, newest to oldest)</li>
                        <li>Default is ASC if you don't specify</li>
                    </ul>
                    <p><strong>Multiple columns:</strong></p>
                    <ul class="lesson-list">
                        <li>Sort by department first, then by name: <code>ORDER BY department, name</code></li>
                        <li>Mix ascending and descending: <code>ORDER BY department ASC, salary DESC</code></li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Latest orders first: <code>ORDER BY order_date DESC</code></li>
                        <li>Alphabetical customer list: <code>ORDER BY name ASC</code></li>
                        <li>Highest paid employees: <code>ORDER BY salary DESC</code></li>
                        <li>Products by category, then price: <code>ORDER BY category, price</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Sort results by one or more columns</li>
                        <li>Choose appropriate sort direction</li>
                        <li>Understand multi-column sorting</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Putting ORDER BY before WHERE</li>
                        <li>Forgetting that text sorts alphabetically</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT name, salary\nFROM employees\nORDER BY salary DESC;',
            instructions: 'List employees from highest to lowest salary. This helps identify your top earners and understand salary distribution.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does ORDER BY do?',
                    options: [
                        'Filters rows',
                        'Sorts the results',
                        'Counts rows',
                        'Joins tables'
                    ],
                    correctIndex: 1,
                    explanation: 'ORDER BY sorts the results in ascending (ASC) or descending (DESC) order.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What does DESC mean in ORDER BY?',
                    options: [
                        'Ascending order (A to Z, 1 to 10)',
                        'Descending order (Z to A, 10 to 1)',
                        'Description',
                        'Delete results'
                    ],
                    correctIndex: 1,
                    explanation: 'DESC means descending order - largest to smallest, Z to A. ASC is ascending (default).'
                }
            ]
        },
        // 8. LIMIT
        {
            id: 8,
            title: 'LIMIT',
            subtitle: 'Controlling Result Size',
            time: '',
            contentHtml: `
                <h1>LIMIT Clause</h1>
                <h2>Control Result Size</h2>
                <div class="lesson-text">
                    <p><code>LIMIT</code> controls how many rows are returned. It's like saying "show me the first 10 results" or "give me the top 5."</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">LIMIT Truncation Visual</div>
                        <div style="text-align: center;">
                            <div class="table-visual">
                                <div class="table-visual-header">All Orders (sorted by total DESC)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">user_id</div>
                                    <div class="table-visual-cell header">total</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">5</div>
                                    <div class="table-visual-cell highlighted">500</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">2</div>
                                    <div class="table-visual-cell highlighted">450</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">8</div>
                                    <div class="table-visual-cell highlighted">400</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">1</div>
                                    <div class="table-visual-cell highlighted">350</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">3</div>
                                    <div class="table-visual-cell highlighted">300</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell removed">...</div>
                                    <div class="table-visual-cell removed">...</div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ LIMIT 5</div>
                            <div class="table-visual">
                                <div class="table-visual-header">Top 5 Results Only</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">user_id</div>
                                    <div class="table-visual-cell header">total</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">5</div>
                                    <div class="table-visual-cell highlighted">500</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">2</div>
                                    <div class="table-visual-cell highlighted">450</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">8</div>
                                    <div class="table-visual-cell highlighted">400</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">1</div>
                                    <div class="table-visual-cell highlighted">350</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">3</div>
                                    <div class="table-visual-cell highlighted">300</div>
                                </div>
                            </div>
                            <div style="margin-top: 10px; font-size: 12px; color: #666;">Rest of the data is cut off</div>
                        </div>
                    </div>
                    <p><strong>Why use LIMIT?</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Performance:</strong> Faster queries with fewer results</li>
                        <li><strong>User experience:</strong> Don't overwhelm users with thousands of rows</li>
                        <li><strong>Testing:</strong> Check your query logic with a small sample</li>
                        <li><strong>Pagination:</strong> Show results in manageable chunks</li>
                    </ul>
                    <p><strong>Common patterns:</strong></p>
                    <ul class="lesson-list">
                        <li>Top performers: <code>ORDER BY score DESC LIMIT 10</code></li>
                        <li>Recent activity: <code>ORDER BY date DESC LIMIT 5</code></li>
                        <li>Sample data: <code>LIMIT 100</code></li>
                        <li>Pagination: <code>LIMIT 20 OFFSET 40</code> (skip 40, show next 20)</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Top 10 orders by total: <code>ORDER BY total DESC LIMIT 10</code></li>
                        <li>Latest 5 orders: <code>ORDER BY order_date DESC LIMIT 5</code></li>
                        <li>First 50 products: <code>LIMIT 50</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Control query result size</li>
                        <li>Combine LIMIT with ORDER BY for "top N" queries</li>
                        <li>Use LIMIT for testing and performance</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Using LIMIT without ORDER BY for "top" queries</li>
                        <li>Forgetting that LIMIT comes last in the query</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT user_id, total\nFROM orders\nORDER BY total DESC\nLIMIT 5;',
            instructions: 'Find the 5 highest-value orders. Return the buyer\'s user_id and the order total, sorted by total descending and limited to 5 rows.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does LIMIT do?',
                    options: [
                        'Filters rows by condition',
                        'Restricts the number of rows returned',
                        'Deletes rows',
                        'Sorts rows'
                    ],
                    correctIndex: 1,
                    explanation: 'LIMIT restricts how many rows are returned. LIMIT 5 returns only the first 5 rows.'
                },
                {
                    type: 'multiple-choice',
                    question: 'To get the top 5 highest values, you need:',
                    options: [
                        'Only LIMIT 5',
                        'Only ORDER BY DESC',
                        'ORDER BY DESC and LIMIT 5',
                        'WHERE and LIMIT 5'
                    ],
                    correctIndex: 2,
                    explanation: 'You need ORDER BY DESC to sort largest first, then LIMIT 5 to get only the top 5 results.'
                }
            ]
        },
        // 9. Aggregate functions
        {
            id: 9,
            title: 'Aggregate Functions',
            subtitle: 'COUNT, SUM, AVG',
            time: '',
            contentHtml: `
                <h1>Aggregate Functions</h1>
                <h2>COUNT, SUM, AVG</h2>
                <div class="lesson-text">
                    <p><strong>Aggregate functions</strong> perform calculations on groups of rows and return a single result. They're like summary statistics for your data.</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">Aggregate Function Visual</div>
                        <div style="text-align: center;">
                            <div class="table-visual">
                                <div class="table-visual-header">browse table (many rows)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">duration</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">120</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">45</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">90</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">60</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">...</div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ SELECT AVG(duration)</div>
                            <div class="table-visual">
                                <div class="table-visual-header">Result (single row)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">avg_seconds</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">78.75</div>
                                </div>
                            </div>
                            <div style="margin-top: 10px; font-size: 12px; color: #666;">Many rows collapse into one summary value</div>
                        </div>
                    </div>
                    <p><strong>Common aggregate functions:</strong></p>
                    <ul class="lesson-list">
                        <li><code>COUNT(*)</code> - counts all rows</li>
                        <li><code>COUNT(column)</code> - counts non-NULL values in a column</li>
                        <li><code>SUM(column)</code> - adds up all values</li>
                        <li><code>AVG(column)</code> - calculates the average</li>
                        <li><code>MIN(column)</code> - finds the minimum value</li>
                        <li><code>MAX(column)</code> - finds the maximum value</li>
                    </ul>
                    <p><strong>Key points:</strong></p>
                    <ul class="lesson-list">
                        <li>Aggregates ignore NULL values (except COUNT(*))</li>
                        <li>You can't mix aggregates with regular columns without GROUP BY</li>
                        <li>Use aliases to make results clearer: <code>COUNT(*) AS total_orders</code></li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Total revenue: <code>SELECT SUM(total) FROM orders</code></li>
                        <li>Average order value: <code>SELECT AVG(total) FROM orders</code></li>
                        <li>Number of users: <code>SELECT COUNT(*) FROM users</code></li>
                        <li>Price range: <code>SELECT MIN(price), MAX(price) FROM products</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Calculate summary statistics</li>
                        <li>Understand how NULLs affect aggregates</li>
                        <li>Use meaningful aliases for results</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Mixing aggregates with non-aggregate columns</li>
                        <li>Forgetting that COUNT(*) counts all rows</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT AVG(duration) AS avg_seconds\nFROM browse;',
            instructions: 'Calculate the average time users spend on your website. This helps measure user engagement and site stickiness.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does the COUNT() function do?',
                    options: [
                        'Adds up all values',
                        'Finds the average',
                        'Counts the number of rows',
                        'Finds the maximum value'
                    ],
                    correctIndex: 2,
                    explanation: 'COUNT() counts how many rows match your criteria. COUNT(*) counts all rows, COUNT(column) counts non-NULL values.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What does AVG() calculate?',
                    options: [
                        'The total sum',
                        'The arithmetic mean/average',
                        'The most common value',
                        'The middle value'
                    ],
                    correctIndex: 1,
                    explanation: 'AVG() calculates the arithmetic mean - it adds all values and divides by the count.'
                }
            ]
        },
        // 10. Data Types
        {
            id: 10,
            title: 'Data Types',
            subtitle: 'Understanding Column Types',
            time: '',
            contentHtml: `
                <h1>Data Types</h1>
                <h2>Understanding Column Types</h2>
                <div class="lesson-text">
                    <p>Every column in a database has a specific <strong>data type</strong> that determines what kind of data it can store and what operations you can perform on it.</p>
                    <p><strong>Common SQL data types:</strong></p>
                    <ul class="lesson-list">
                        <li><code>TEXT</code> - stores text/strings (names, descriptions, emails)</li>
                        <li><code>INTEGER</code> - stores whole numbers (ages, counts, IDs)</li>
                        <li><code>REAL/NUMERIC</code> - stores decimal numbers (prices, percentages)</li>
                        <li><code>DATE</code> - stores dates (birthdays, order dates)</li>
                        <li><code>BOOLEAN</code> - stores true/false values (is_active, is_premium)</li>
                    </ul>
                    <p><strong>Why data types matter:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Operations:</strong> You can AVG(price) but not AVG(name)</li>
                        <li><strong>Storage:</strong> Numbers take less space than text</li>
                        <li><strong>Validation:</strong> Prevents invalid data entry</li>
                        <li><strong>Sorting:</strong> Numbers sort numerically, text alphabetically</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Price calculations: <code>SELECT AVG(price) FROM products</code> (price is NUMERIC)</li>
                        <li>Text operations: <code>WHERE name LIKE 'John%'</code> (name is TEXT)</li>
                        <li>Date filtering: <code>WHERE order_date > '2024-01-01'</code> (order_date is DATE)</li>
                        <li>Boolean filtering: <code>WHERE is_active = true</code> (is_active is BOOLEAN)</li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Identify data types in your queries</li>
                        <li>Choose appropriate operations for each type</li>
                        <li>Understand why some operations fail</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Trying to do math on TEXT columns</li>
                        <li>Comparing dates as strings</li>
                        <li>Using quotes around numbers</li>
                    </ul>
                </div>
            `,
            expectedQuery: "SELECT name, price, category\nFROM products\nWHERE price > 100 AND category = 'Electronics';",
            instructions: 'Find electronics products over $100. Notice how we can compare price (NUMERIC) with a number, and category (TEXT) with a string.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'Which data type stores text?',
                    options: [
                        'INTEGER',
                        'REAL',
                        'TEXT',
                        'NUMERIC'
                    ],
                    correctIndex: 2,
                    explanation: 'TEXT stores text/string data like names, emails, descriptions. TEXT values need single quotes in SQL.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Which data type stores whole numbers?',
                    options: [
                        'TEXT',
                        'REAL',
                        'INTEGER',
                        'BOOLEAN'
                    ],
                    correctIndex: 2,
                    explanation: 'INTEGER stores whole numbers without decimals (1, 2, 100, -5). REAL stores decimals.'
                }
            ]
        },
        // 11. GROUP BY basics
        {
            id: 11,
            title: 'GROUP BY Basics',
            subtitle: 'Grouping and Aggregating',
            time: '',
            contentHtml: `
                <h1>GROUP BY Basics</h1>
                <h2>Grouping and Aggregating</h2>
                <div class="lesson-text">
                    <p><code>GROUP BY</code> is one of the most powerful SQL concepts. It lets you create summaries by categories, like "show me sales by region" or "count employees by department."</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">GROUP BY Aggregation Visual</div>
                        <div style="text-align: center;">
                            <div class="table-visual">
                                <div class="table-visual-header">employees (individual rows)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">name</div>
                                    <div class="table-visual-cell header">department</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Alice</div>
                                    <div class="table-visual-cell" style="background-color: #e3f2fd;">Engineering</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Bob</div>
                                    <div class="table-visual-cell" style="background-color: #fff3cd;">Marketing</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Carol</div>
                                    <div class="table-visual-cell" style="background-color: #e3f2fd;">Engineering</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">David</div>
                                    <div class="table-visual-cell" style="background-color: #d4edda;">Sales</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">Eva</div>
                                    <div class="table-visual-cell" style="background-color: #fff3cd;">Marketing</div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ GROUP BY department, COUNT(*)</div>
                            <div class="table-visual">
                                <div class="table-visual-header">Grouped Result (summary by category)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">department</div>
                                    <div class="table-visual-cell header">count</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Engineering</div>
                                    <div class="table-visual-cell highlighted">2</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Marketing</div>
                                    <div class="table-visual-cell highlighted">2</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Sales</div>
                                    <div class="table-visual-cell highlighted">1</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <p><strong>How GROUP BY works:</strong></p>
                    <ul class="lesson-list">
                        <li>Groups rows with the same values in specified columns</li>
                        <li>Applies aggregate functions (COUNT, SUM, AVG) to each group</li>
                        <li>Returns one row per group instead of individual rows</li>
                    </ul>
                    <p><strong>Common aggregate functions:</strong></p>
                    <ul class="lesson-list">
                        <li><code>COUNT(*)</code> - counts rows in each group</li>
                        <li><code>SUM(column)</code> - adds up values in each group</li>
                        <li><code>AVG(column)</code> - calculates average for each group</li>
                        <li><code>MIN(column)</code> - finds minimum value in each group</li>
                        <li><code>MAX(column)</code> - finds maximum value in each group</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Sales by region: <code>SELECT region, SUM(sales) FROM orders GROUP BY region</code></li>
                        <li>Department sizes: <code>SELECT department, COUNT(*) FROM employees GROUP BY department</code></li>
                        <li>Average order value by user: <code>SELECT user_id, AVG(total) FROM orders GROUP BY user_id</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Group data by categories</li>
                        <li>Apply aggregate functions to groups</li>
                        <li>Understand the difference between individual rows and grouped summaries</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Selecting non-grouped columns without aggregates</li>
                        <li>Forgetting GROUP BY when using aggregates</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT department, COUNT(*) AS num_employees\nFROM employees\nGROUP BY department;',
            instructions: 'Count how many employees are in each department. This groups employees by department and counts them.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does GROUP BY do?',
                    options: [
                        'Filters rows',
                        'Sorts results',
                        'Groups rows with the same values together',
                        'Joins tables'
                    ],
                    correctIndex: 2,
                    explanation: 'GROUP BY groups rows that have the same values in specified columns so you can perform aggregate functions on each group.'
                },
                {
                    type: 'multiple-choice',
                    question: 'When using GROUP BY, what can you select?',
                    options: [
                        'Any column from the table',
                        'Only the grouped column(s) and aggregate functions',
                        'Only aggregate functions',
                        'Nothing'
                    ],
                    correctIndex: 1,
                    explanation: 'You can only SELECT the columns you GROUP BY and aggregate functions (COUNT, AVG, SUM, etc.).'
                }
            ]
        },
        // 12. HAVING clause
        {
            id: 12,
            title: 'HAVING Clause',
            subtitle: 'Filtering Groups',
            time: '',
            contentHtml: `
                <h1>HAVING Clause</h1>
                <h2>Filtering Groups After Aggregation</h2>
                <div class="lesson-text">
                    <p>The <code>HAVING</code> clause lets you filter groups based on aggregate results. Think of it as "WHERE for groups."</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">WHERE vs HAVING</div>
                        <div class="flow-diagram">
                            <div class="flow-box">Raw Data</div>
                            <div class="flow-arrow">→</div>
                            <div class="flow-box" style="background-color: #fff3cd; border-color: #ffc107;">WHERE<br/>(filter rows)</div>
                            <div class="flow-arrow">→</div>
                            <div class="flow-box">GROUP BY<br/>(create groups)</div>
                            <div class="flow-arrow">→</div>
                            <div class="flow-box" style="background-color: #d4edda; border-color: #28a745;">HAVING<br/>(filter groups)</div>
                            <div class="flow-arrow">→</div>
                            <div class="flow-box">Final Result</div>
                        </div>
                        <div style="margin-top: 15px; text-align: left; padding: 0 20px;">
                            <p style="margin: 8px 0;"><strong style="color: #ffc107;">WHERE</strong> filters individual rows BEFORE grouping</p>
                            <p style="margin: 8px 0;"><strong style="color: #28a745;">HAVING</strong> filters groups AFTER aggregation</p>
                        </div>
                    </div>
                    <p><strong>HAVING vs WHERE:</strong></p>
                    <ul class="lesson-list">
                        <li><code>WHERE</code> filters rows BEFORE grouping</li>
                        <li><code>HAVING</code> filters groups AFTER aggregation</li>
                        <li>Use HAVING when filtering on aggregate results</li>
                    </ul>
                    <p><strong>When to use HAVING:</strong></p>
                    <ul class="lesson-list">
                        <li>Find departments with more than 5 employees</li>
                        <li>Show users whose department has more than 5 people</li>
                        <li>Display products ordered more than 10 times</li>
                        <li>Identify regions with average sales above $500</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Active users: <code>SELECT user_id, COUNT(*) FROM orders GROUP BY user_id HAVING COUNT(*) > 3</code></li>
                        <li>High spenders: <code>SELECT user_id, SUM(total) FROM orders GROUP BY user_id HAVING SUM(total) > 500</code></li>
                        <li>Busy departments: <code>SELECT department, COUNT(*) FROM employees GROUP BY department HAVING COUNT(*) >= 3</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Filter groups based on aggregate results</li>
                        <li>Distinguish between WHERE and HAVING</li>
                        <li>Combine GROUP BY with HAVING for powerful analysis</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Using WHERE instead of HAVING for aggregate conditions</li>
                        <li>Forgetting that HAVING comes after GROUP BY</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT department, COUNT(*) AS num_employees\nFROM employees\nGROUP BY department\nHAVING COUNT(*) >= 2;',
            instructions: 'Find departments that have 2 or more employees. This helps identify well-staffed departments and plan resource allocation.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What is the difference between WHERE and HAVING?',
                    options: [
                        'They are the same',
                        'WHERE filters rows before grouping, HAVING filters groups after',
                        'HAVING filters rows before grouping, WHERE filters groups after',
                        'WHERE is for text, HAVING is for numbers'
                    ],
                    correctIndex: 1,
                    explanation: 'WHERE filters individual rows BEFORE grouping. HAVING filters groups AFTER aggregation.'
                },
                {
                    type: 'multiple-choice',
                    question: 'When do you use HAVING instead of WHERE?',
                    options: [
                        'Always use HAVING',
                        'When filtering on aggregate functions like COUNT() or SUM()',
                        'When filtering text columns',
                        'Never use HAVING'
                    ],
                    correctIndex: 1,
                    explanation: 'Use HAVING when you need to filter based on aggregate results (like COUNT(*) >= 2).'
                }
            ]
        },
        // 13. Aliases (AS)
        {
            id: 13,
            title: 'Aliases',
            subtitle: 'AS for Columns and Tables',
            time: '',
            contentHtml: `
                <h1>Aliases</h1>
                <h2>AS for Columns and Tables</h2>
                <div class="lesson-text">
                    <p><strong>Aliases</strong> give temporary names to columns or tables, making queries more readable and manageable.</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">Column Aliases Example</div>
                        <div style="text-align: center;">
                            <div class="table-visual">
                                <div class="table-visual-header">Without Alias</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">COUNT(*)</div>
                                    <div class="table-visual-cell header">AVG(price)</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">150</div>
                                    <div class="table-visual-cell">299.99</div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ Add AS aliases</div>
                            <div class="table-visual">
                                <div class="table-visual-header">With Aliases (More Readable!)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header highlighted">total_products</div>
                                    <div class="table-visual-cell header highlighted">average_price</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell">150</div>
                                    <div class="table-visual-cell">299.99</div>
                                </div>
                            </div>
                            <div style="margin-top: 10px; font-size: 12px; color: #666;">Aliases make results much easier to understand!</div>
                        </div>
                    </div>
                    <p><strong>Column aliases:</strong></p>
                    <ul class="lesson-list">
                        <li>Make results clearer: <code>COUNT(*) AS total_orders</code></li>
                        <li>Shorten long expressions: <code>AVG(salary) AS avg_pay</code></li>
                        <li>Create custom column names: <code>first_name || ' ' || last_name AS full_name</code></li>
                    </ul>
                    <p><strong>Table aliases:</strong></p>
                    <ul class="lesson-list">
                        <li>Shorten table names: <code>FROM users u</code></li>
                        <li>Essential for JOINs: <code>FROM users u INNER JOIN orders o</code></li>
                        <li>Make queries more readable: <code>FROM users u, orders o</code></li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Clear column names: <code>SELECT COUNT(*) AS num_users FROM users</code></li>
                        <li>Table shortcuts: <code>SELECT u.name, o.total FROM users u INNER JOIN orders o ON u.id = o.user_id</code></li>
                        <li>Calculated columns: <code>SELECT price * 1.1 AS price_with_tax FROM products</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Use AS to rename columns and tables</li>
                        <li>Understand when aliases are required (JOINs)</li>
                        <li>Write more readable queries</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Forgetting AS when renaming columns</li>
                        <li>Using table aliases inconsistently</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT u.name AS customer_name, COUNT(o.id) AS order_count\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id\nGROUP BY u.id, u.name;',
            instructions: 'Count orders per customer using aliases. Notice how table aliases (u, o) make the JOIN clearer and column aliases make results more readable.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does AS do in SQL?',
                    options: [
                        'Deletes columns',
                        'Renames columns or tables (creates aliases)',
                        'Filters rows',
                        'Joins tables'
                    ],
                    correctIndex: 1,
                    explanation: 'AS creates an alias - a temporary name for a column or table that makes queries easier to read and write.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Why use table aliases like "u" for users?',
                    options: [
                        'Required by SQL',
                        'Makes queries shorter and easier to read',
                        'Improves performance',
                        'Hides table names'
                    ],
                    correctIndex: 1,
                    explanation: 'Table aliases make queries shorter and clearer, especially when joining multiple tables or referencing the same table twice.'
                }
            ]
        },
        // 14. INNER JOIN
        {
            id: 14,
            title: 'INNER JOIN',
            subtitle: 'Combining Rows',
            time: '',
            contentHtml: `
                <h1>Combining Tables</h1>
                <h2>INNER JOIN - The Most Common Join</h2>
                <div class="lesson-text">
                    <p><code>INNER JOIN</code> is the most frequently used join type. It combines rows from two tables where there's a matching value in both tables.</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">INNER JOIN Visual</div>
                        <div style="text-align: center;">
                            <div style="display: inline-block; margin: 10px;">
                                <div class="table-visual">
                                    <div class="table-visual-header">users table</div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell header">id</div>
                                        <div class="table-visual-cell header">name</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">1</div>
                                        <div class="table-visual-cell highlighted">Alice</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">2</div>
                                        <div class="table-visual-cell highlighted">Bob</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell removed">3</div>
                                        <div class="table-visual-cell removed">Carol</div>
                                    </div>
                                </div>
                            </div>
                            <div style="display: inline-block; margin: 10px;">
                                <div class="table-visual">
                                    <div class="table-visual-header">orders table</div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell header">user_id</div>
                                        <div class="table-visual-cell header">total</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">1</div>
                                        <div class="table-visual-cell highlighted">100</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">2</div>
                                        <div class="table-visual-cell highlighted">200</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">1</div>
                                        <div class="table-visual-cell highlighted">50</div>
                                    </div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ INNER JOIN ON users.id = orders.user_id</div>
                            <div class="table-visual">
                                <div class="table-visual-header">Result (matched rows only)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">name</div>
                                    <div class="table-visual-cell header">total</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Alice</div>
                                    <div class="table-visual-cell highlighted">100</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Bob</div>
                                    <div class="table-visual-cell highlighted">200</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Alice</div>
                                    <div class="table-visual-cell highlighted">50</div>
                                </div>
                            </div>
                            <div style="margin-top: 10px; font-size: 12px; color: #666;">
                                Note: Carol is excluded (no orders). Each order gets its own row.
                            </div>
                        </div>
                    </div>

                    <p><strong>Think of it like this:</strong></p>
                    <ul class="lesson-list">
                        <li>You have a list of users (users table)</li>
                        <li>You have a list of orders (orders table)</li>
                        <li>INNER JOIN shows only users who have placed orders</li>
                        <li>It excludes users with no orders and orders with no user</li>
                    </ul>
                    <p><strong>Why INNER JOIN is so important:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Complete data:</strong> Get user names with their order details</li>
                        <li><strong>Related information:</strong> Combine users with their traffic sources</li>
                        <li><strong>Business logic:</strong> Only show records where relationships exist</li>
                    </ul>
                    <p style="margin-top:10px;"><strong>Reading results:</strong> You may see <em>repeated names</em> — each row represents one order for that user.</p>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>User orders: <code>SELECT u.name, o.total FROM users u INNER JOIN orders o ON u.id = o.user_id</code></li>
                        <li>User traffic sources: <code>SELECT u.name, pv.utm_source FROM users u INNER JOIN page_visits pv ON u.id = pv.user_id</code></li>
                        <li>Funnel analysis: <code>SELECT b.user_id, c.start_time FROM browse b INNER JOIN checkout c ON b.user_id = c.user_id</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Combine data from multiple tables</li>
                        <li>Understand the ON clause for matching rows</li>
                        <li>Use table aliases to keep queries readable</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Forgetting the ON clause</li>
                        <li>Using wrong column names in the ON clause</li>
                    </ul>

                    <h3>Try next (optional)</h3>
                    <div class="code-example"><pre><code>-- Make results easier to scan
SELECT u.name, o.total
FROM users u
INNER JOIN orders o ON u.id = o.user_id
ORDER BY u.name, o.total DESC;</code></pre></div>
                </div>
            `,
            expectedQuery: 'SELECT u.name, o.total\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id;',
            instructions: 'Get customer names with their order data. This combines user information with their order data.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does INNER JOIN return?',
                    options: [
                        'All rows from both tables',
                        'Only rows where there is a match in BOTH tables',
                        'All rows from the left table',
                        'All rows from the right table'
                    ],
                    correctIndex: 1,
                    explanation: 'INNER JOIN returns only rows where the join condition is met in BOTH tables. No matches = no results.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What is the ON clause used for in a JOIN?',
                    options: [
                        'Sorting results',
                        'Filtering rows',
                        'Specifying how tables are connected',
                        'Counting rows'
                    ],
                    correctIndex: 2,
                    explanation: 'ON specifies the join condition - how rows from different tables should be matched (e.g., u.id = o.user_id).'
                }
            ]
        },
        // 15. LEFT JOIN
        {
            id: 15,
            title: 'LEFT JOIN',
            subtitle: 'Including All Left Rows',
            time: '',
            contentHtml: `
                <h1>LEFT JOIN</h1>
                <h2>Including All Left Rows</h2>
                <div class="lesson-text">
                    <p><code>LEFT JOIN</code> returns ALL rows from the left table, plus matching rows from the right table. Where there's no match, you get NULL values.</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">LEFT JOIN Visual</div>
                        <div style="text-align: center;">
                            <div style="display: inline-block; margin: 10px;">
                                <div class="table-visual">
                                    <div class="table-visual-header">users (LEFT table)</div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell header">id</div>
                                        <div class="table-visual-cell header">name</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">1</div>
                                        <div class="table-visual-cell highlighted">Alice</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">2</div>
                                        <div class="table-visual-cell highlighted">Bob</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">3</div>
                                        <div class="table-visual-cell highlighted">Carol</div>
                                    </div>
                                </div>
                            </div>
                            <div style="display: inline-block; margin: 10px;">
                                <div class="table-visual">
                                    <div class="table-visual-header">orders (RIGHT table)</div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell header">user_id</div>
                                        <div class="table-visual-cell header">total</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">1</div>
                                        <div class="table-visual-cell highlighted">100</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell highlighted">2</div>
                                        <div class="table-visual-cell highlighted">200</div>
                                    </div>
                                    <div class="table-visual-row">
                                        <div class="table-visual-cell removed">-</div>
                                        <div class="table-visual-cell removed">-</div>
                                    </div>
                                </div>
                            </div>
                            <div class="arrow-down">↓ LEFT JOIN ON users.id = orders.user_id</div>
                            <div class="table-visual">
                                <div class="table-visual-header">Result (ALL left rows + matches)</div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell header">name</div>
                                    <div class="table-visual-cell header">total</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Alice</div>
                                    <div class="table-visual-cell highlighted">100</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Bob</div>
                                    <div class="table-visual-cell highlighted">200</div>
                                </div>
                                <div class="table-visual-row">
                                    <div class="table-visual-cell highlighted">Carol</div>
                                    <div class="table-visual-cell" style="background-color: #f8d7da;">NULL</div>
                                </div>
                            </div>
                            <div style="margin-top: 10px; font-size: 12px; color: #666;">
                                Note: Carol is INCLUDED (all left rows) but has NULL for total (no match)
                            </div>
                        </div>
                    </div>

                    <p><strong>Key difference from INNER JOIN:</strong></p>
                    <ul class="lesson-list">
                        <li><code>INNER JOIN</code> - only shows records that match in BOTH tables</li>
                        <li><code>LEFT JOIN</code> - shows ALL records from the left table, plus matches from the right</li>
                    </ul>
                    <p><strong>When to use LEFT JOIN:</strong></p>
                    <ul class="lesson-list">
                        <li>Find users who haven't placed orders</li>
                        <li>Show all users with their optional traffic sources</li>
                        <li>Include all browse events, even those without checkouts</li>
                        <li>Get complete user lists with optional order data</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>All users with orders: <code>SELECT u.name, o.total FROM users u LEFT JOIN orders o ON u.id = o.user_id</code></li>
                        <li>Users without orders: <code>SELECT u.name FROM users u LEFT JOIN orders o ON u.id = o.user_id WHERE o.id IS NULL</code></li>
                        <li>All users with their traffic sources: <code>SELECT u.name, pv.utm_source FROM users u LEFT JOIN page_visits pv ON u.id = pv.user_id</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Include all rows from the left table</li>
                        <li>Handle missing matches with NULL values</li>
                        <li>Find records that don't have matches</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Confusing LEFT JOIN with INNER JOIN</li>
                        <li>Not handling NULL values in results</li>
                    </ul>

                    <h3>Other JOIN types</h3>
                    <p>For completeness, there are also <code>RIGHT JOIN</code> (includes all right table rows) and <code>FULL OUTER JOIN</code> (includes all rows from both tables), but these are less commonly used in practice.</p>

                    <h3>Try next (optional)</h3>
                    <div class="code-example"><pre><code>-- Only users who haven't ordered yet
SELECT u.name
FROM users u
LEFT JOIN orders o ON u.id = o.user_id
WHERE o.id IS NULL
ORDER BY u.name;</code></pre></div>
                </div>
            `,
            expectedQuery: 'SELECT u.name, o.total\nFROM users u\nLEFT JOIN orders o ON u.id = o.user_id;',
            instructions: 'Get all users with their order totals. Users without orders will show NULL for the total column.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does LEFT JOIN return?',
                    options: [
                        'Only matching rows',
                        'All rows from the left table, matches from right',
                        'All rows from the right table, matches from left',
                        'All rows from both tables'
                    ],
                    correctIndex: 1,
                    explanation: 'LEFT JOIN returns ALL rows from the left table. If there\'s no match in the right table, those columns show NULL.'
                },
                {
                    type: 'multiple-choice',
                    question: 'When would you use LEFT JOIN instead of INNER JOIN?',
                    options: [
                        'Always use LEFT JOIN',
                        'When you want to keep all rows from the first table even if no match exists',
                        'When you want only matching rows',
                        'They are the same'
                    ],
                    correctIndex: 1,
                    explanation: 'Use LEFT JOIN when you want to keep ALL rows from the left table, even if there\'s no matching row in the right table.'
                }
            ]
        },
        // 16. Multi-table JOINs
        {
            id: 16,
            title: 'Multi-table JOINs',
            subtitle: 'Joining Three or More Tables',
            time: '',
            contentHtml: `
                <h1>Multi-table JOINs</h1>
                <h2>Combining Multiple Tables</h2>
                <div class="lesson-text">
                    <p>Real-world queries often need data from multiple tables. You can chain JOINs together to combine three, four, or more tables in a single query.</p>
                    
                    <div class="visual-diagram">
                        <div class="visual-diagram-title">3-Table JOIN Flow</div>
                        <div class="flow-diagram">
                            <div class="flow-box" style="background-color: #e3f2fd;">users<br/>(id, name)</div>
                            <div class="flow-arrow">→ JOIN →</div>
                            <div class="flow-box" style="background-color: #fff3cd;">orders<br/>(user_id, total)</div>
                            <div class="flow-arrow">→ JOIN →</div>
                            <div class="flow-box" style="background-color: #d4edda;">page_visits<br/>(user_id, utm_source)</div>
                        </div>
                        <div style="margin-top: 15px; text-align: center; padding: 10px; background: #f8f9fa; border-radius: 6px;">
                            <strong>Result:</strong> Customer name + Order total + Traffic source<br/>
                            <span style="font-size: 12px; color: #666;">Answer: "Who bought what, and how did they find us?"</span>
                        </div>
                    </div>
                    <p><strong>How multi-table JOINs work:</strong></p>
                    <ul class="lesson-list">
                        <li>Start with one table as the base</li>
                        <li>Add additional tables one by one with JOIN</li>
                        <li>Each JOIN connects to the growing result set</li>
                        <li>Use aliases to keep track of which table is which</li>
                    </ul>
                    <p><strong>Common patterns:</strong></p>
                    <ul class="lesson-list">
                        <li>Users → Orders → Page Visits: <code>FROM users u JOIN orders o ON u.id = o.user_id JOIN page_visits pv ON pv.user_id = u.id</code></li>
                        <li>Browse → Checkout → Purchase (funnels): <code>FROM browse b LEFT JOIN checkout c ON b.user_id = c.user_id LEFT JOIN purchase p ON c.user_id = p.user_id</code></li>
                        <li>Employees → Departments → (hypothetical) Locations</li>
                    </ul>
                    <p><strong>Best practices:</strong></p>
                    <ul class="lesson-list">
                        <li>Use meaningful table aliases (u for users, o for orders, pv for page_visits)</li>
                        <li>Be explicit about JOIN types (INNER vs LEFT)</li>
                        <li>Test with LIMIT first to check your logic</li>
                        <li>Consider performance with large datasets</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Attribution by order: <code>SELECT u.name, pv.utm_source, o.total FROM users u JOIN orders o ON u.id = o.user_id JOIN page_visits pv ON pv.user_id = u.id</code></li>
                        <li>Simple funnel pull: <code>SELECT COUNT(DISTINCT b.user_id), COUNT(DISTINCT c.user_id), COUNT(DISTINCT p.user_id) FROM browse b LEFT JOIN checkout c ON b.user_id = c.user_id LEFT JOIN purchase p ON c.user_id = p.user_id</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Chain multiple JOINs together</li>
                        <li>Use aliases effectively in complex queries</li>
                        <li>Understand the order of operations</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Forgetting aliases in multi-table queries</li>
                        <li>Using wrong column references</li>
                        <li>Creating Cartesian products accidentally</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT u.name AS customer, pv.utm_source AS source, o.total\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id\nINNER JOIN page_visits pv ON pv.user_id = u.id;',
            instructions: 'Join three tables to see who bought what and from which marketing source. Return customer name, traffic source, and order total.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'Can you join more than two tables?',
                    options: [
                        'No, only two tables can be joined',
                        'Yes, you can join multiple tables',
                        'Only with LEFT JOIN',
                        'Only with special databases'
                    ],
                    correctIndex: 1,
                    explanation: 'Yes! You can join as many tables as needed by chaining multiple JOIN clauses together.'
                },
                {
                    type: 'multiple-choice',
                    question: 'When joining 3+ tables, what should you pay attention to?',
                    options: [
                        'Nothing special',
                        'The order of joins and which columns connect each table',
                        'Only the first table',
                        'Table names only'
                    ],
                    correctIndex: 1,
                    explanation: 'With multi-table joins, carefully consider the order and ensure each table connects properly via foreign keys.'
                }
            ]
        },
        // 17. Usage Funnels (Simplified)
        {
            id: 17,
            title: 'Usage Funnels',
            subtitle: 'Step Conversion',
            time: '',
            contentHtml: `
                <h1>Conversion Funnels</h1>
                <h2>Measuring User Journey Success</h2>
                <div class="lesson-text">
                    <p>A <strong>funnel</strong> tracks how users move through different stages of your website or app. It's like measuring how many people walk through each door in a store.</p>
                    <p><strong>Why funnels matter:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Identify bottlenecks:</strong> Where do users drop off?</li>
                        <li><strong>Optimize conversion:</strong> Focus improvements on weak spots</li>
                        <li><strong>Business metrics:</strong> Track success of marketing campaigns</li>
                        <li><strong>User experience:</strong> Understand user behavior patterns</li>
                    </ul>
                    <p><strong>Common funnel stages:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Website:</strong> Visit → Browse → Add to Cart → Checkout → Purchase</li>
                        <li><strong>App:</strong> Download → Open → Sign Up → First Action → Regular Use</li>
                        <li><strong>Email:</strong> Sent → Opened → Clicked → Converted</li>
                        <li><strong>Sales:</strong> Lead → Demo → Proposal → Close</li>
                    </ul>
                    <p><strong>How to calculate conversion rates:</strong></p>
                    <ul class="lesson-list">
                        <li>Step 1 to Step 2: <code>(Step2_users / Step1_users) * 100</code></li>
                        <li>Overall funnel: <code>(Final_step_users / First_step_users) * 100</code></li>
                        <li>Use <code>COUNT(DISTINCT user_id)</code> to avoid double-counting</li>
                    </ul>
                    <p><strong>Simple funnel example:</strong></p>
                    <div class="code-example"><pre><code>-- Count users at each step
SELECT 
  COUNT(DISTINCT b.user_id) AS visitors,
  COUNT(DISTINCT c.user_id) AS checkouts,
  COUNT(DISTINCT p.user_id) AS purchases
FROM browse b
LEFT JOIN checkout c ON b.user_id = c.user_id
LEFT JOIN purchase p ON c.user_id = p.user_id;</code></pre></div>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Understand funnel analysis concepts</li>
                        <li>Use LEFT JOINs to track user progression</li>
                        <li>Calculate conversion rates</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Not using DISTINCT with user counts</li>
                        <li>Confusing the order of JOINs</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT COUNT(DISTINCT b.user_id) AS visitors,\nCOUNT(DISTINCT c.user_id) AS checkouts,\nCOUNT(DISTINCT p.user_id) AS purchases\nFROM browse b\nLEFT JOIN checkout c ON b.user_id = c.user_id\nLEFT JOIN purchase p ON c.user_id = p.user_id;',
            instructions: 'Calculate the basic funnel metrics: how many visitors, how many reached checkout, and how many completed purchase.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What is a conversion funnel?',
                    options: [
                        'A type of database',
                        'A series of steps users take toward a goal',
                        'A sorting method',
                        'A JOIN type'
                    ],
                    correctIndex: 1,
                    explanation: 'A funnel tracks user progression through steps (browse → checkout → purchase) to measure conversion rates.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Why use DISTINCT in COUNT(DISTINCT user_id)?',
                    options: [
                        'To count each user only once',
                        'To count all rows',
                        'To sort users',
                        'To delete duplicates'
                    ],
                    correctIndex: 0,
                    explanation: 'DISTINCT counts each unique user once, even if they browsed multiple times.'
                }
            ]
        },
        // 18. Subqueries
        {
            id: 18,
            title: 'Subqueries',
            subtitle: 'Query inside a Query',
            time: '',
            contentHtml: `
                <h1>Advanced Query Logic</h1>
                <h2>Subqueries - Query Within a Query</h2>
                <div class="lesson-text">
                    <p><strong>Subqueries</strong> let you use the results of one query as input for another query. Think of it as asking a question to answer a bigger question.</p>
                    <p><strong>When to use subqueries:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Comparative analysis:</strong> "Show me orders above average"</li>
                        <li><strong>Filtering with calculations:</strong> "Find users who placed orders above average"</li>
                        <li><strong>Multi-step logic:</strong> "Get products from categories with high sales"</li>
                        <li><strong>Dynamic thresholds:</strong> "Show employees earning above department average"</li>
                    </ul>
                    <p><strong>Subquery types:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>WHERE subqueries:</strong> Filter based on calculated values</li>
                        <li><strong>FROM subqueries:</strong> Use query results as a table</li>
                        <li><strong>SELECT subqueries:</strong> Add calculated columns</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Above-average orders: <code>WHERE total > (SELECT AVG(total) FROM orders)</code></li>
                        <li>Top users: <code>WHERE user_id IN (SELECT user_id FROM orders GROUP BY user_id HAVING COUNT(*) > 5)</code></li>
                        <li>Above-average products: <code>WHERE price > (SELECT AVG(price) FROM products)</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Use subqueries for complex filtering</li>
                        <li>Understand when subqueries are more appropriate than JOINs</li>
                        <li>Write readable nested queries</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Subqueries that return multiple values when one is expected</li>
                        <li>Not considering performance implications</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT id, total\nFROM orders\nWHERE total > (SELECT AVG(total) FROM orders);',
            instructions: 'Identify high-value orders that exceed the average order value. This helps focus on your most profitable transactions and understand what makes them special.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What is a subquery?',
                    options: [
                        'A broken query',
                        'A query inside another query',
                        'A sorted query',
                        'A deleted query'
                    ],
                    correctIndex: 1,
                    explanation: 'A subquery is a query nested inside another query, often in WHERE or FROM clauses.'
                },
                {
                    type: 'multiple-choice',
                    question: 'When does the subquery execute?',
                    options: [
                        'After the outer query',
                        'At the same time as outer query',
                        'Before the outer query',
                        'Never'
                    ],
                    correctIndex: 2,
                    explanation: 'The subquery executes first, then its result is used by the outer query.'
                }
            ]
        },
        // 19. CASE
        {
            id: 19,
            title: 'CASE Expressions',
            subtitle: 'Conditional Labels',
            time: '',
            contentHtml: `
                <h1>Conditional Logic</h1>
                <h2>CASE Expressions - If/Then in SQL</h2>
                <div class="lesson-text">
                    <p><code>CASE</code> expressions let you create conditional logic in SQL, like "if this, then that" statements. They're incredibly powerful for data categorization and analysis.</p>
                    <p><strong>When to use CASE:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Data categorization:</strong> Group orders by value levels</li>
                        <li><strong>Status labels:</strong> Convert codes to readable text</li>
                        <li><strong>Calculations:</strong> Apply different formulas based on conditions</li>
                        <li><strong>Data cleaning:</strong> Standardize inconsistent values</li>
                    </ul>
                    <p><strong>CASE syntax:</strong></p>
                    <div class="code-example"><pre><code>CASE 
  WHEN condition1 THEN result1
  WHEN condition2 THEN result2
  ELSE default_result
END</code></pre></div>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Customer tiers: <code>CASE WHEN total_spent > 1000 THEN 'Premium' WHEN total_spent > 500 THEN 'Gold' ELSE 'Silver' END</code></li>
                        <li>Order status: <code>CASE WHEN shipped_date IS NOT NULL THEN 'Shipped' WHEN order_date > '2024-01-01' THEN 'Processing' ELSE 'Pending' END</code></li>
                        <li>Price categories: <code>CASE WHEN price > 100 THEN 'Expensive' WHEN price > 50 THEN 'Moderate' ELSE 'Budget' END</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Create conditional logic in queries</li>
                        <li>Categorize data based on conditions</li>
                        <li>Use CASE in SELECT, WHERE, and ORDER BY</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Forgetting the END keyword</li>
                        <li>Not handling all possible cases</li>
                    </ul>
                </div>
            `,
            expectedQuery: "SELECT id, total,\nCASE \n  WHEN total > 500 THEN 'High Value'\n  WHEN total > 200 THEN 'Medium Value'\n  ELSE 'Low Value'\nEND AS order_tier\nFROM orders;",
            instructions: 'Categorize orders by value tier. This helps segment orders and understand your order distribution.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does CASE do in SQL?',
                    options: [
                        'Changes text case (uppercase/lowercase)',
                        'Creates conditional logic (if/then/else)',
                        'Joins tables',
                        'Filters rows'
                    ],
                    correctIndex: 1,
                    explanation: 'CASE creates conditional logic - like if/then/else statements to categorize or transform data.'
                },
                {
                    type: 'multiple-choice',
                    question: 'How does CASE evaluate conditions?',
                    options: [
                        'All at once',
                        'From top to bottom, stops at first match',
                        'From bottom to top',
                        'Randomly'
                    ],
                    correctIndex: 1,
                    explanation: 'CASE evaluates from top to bottom and returns the first matching WHEN condition. Order matters!'
                }
            ]
        },
        // 20. Date Functions
        {
            id: 20,
            title: 'Date Functions',
            subtitle: 'Working with Dates',
            time: '',
            contentHtml: `
                <h1>Working with Dates</h1>
                <h2>Date Functions and Formatting</h2>
                <div class="lesson-text">
                    <p>Dates are crucial in business analysis. SQL provides powerful functions to extract, format, and calculate with dates.</p>
                    <p><strong>Common date functions:</strong></p>
                    <ul class="lesson-list">
                        <li><code>strftime('%Y-%m', date)</code> - format dates (year-month)</li>
                        <li><code>strftime('%Y', date)</code> - extract year</li>
                        <li><code>strftime('%m', date)</code> - extract month</li>
                        <li><code>strftime('%d', date)</code> - extract day</li>
                        <li><code>date('now')</code> - current date</li>
                    </ul>
                    <p><strong>Format codes:</strong></p>
                    <ul class="lesson-list">
                        <li><code>%Y</code> - 4-digit year (2024)</li>
                        <li><code>%m</code> - month (01-12)</li>
                        <li><code>%d</code> - day (01-31)</li>
                        <li><code>%Y-%m</code> - year-month (2024-01)</li>
                        <li><code>%Y-%m-%d</code> - full date (2024-01-15)</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Monthly sales: <code>SELECT strftime('%Y-%m', order_date), SUM(total) FROM orders GROUP BY 1</code></li>
                        <li>Yearly growth: <code>SELECT strftime('%Y', date), COUNT(*) FROM events GROUP BY 1</code></li>
                        <li>Daily traffic: <code>SELECT strftime('%Y-%m-%d', visit_date), COUNT(*) FROM visits GROUP BY 1</code></li>
                        <li>Quarterly reports: <code>SELECT strftime('%Y-Q', date), AVG(revenue) FROM sales GROUP BY 1</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Extract parts of dates (year, month, day)</li>
                        <li>Format dates for grouping and analysis</li>
                        <li>Use date functions in GROUP BY</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Using wrong format codes</li>
                        <li>Not grouping by formatted dates</li>
                    </ul>
                </div>
            `,
            expectedQuery: `SELECT strftime('%Y-%m', visit_date) AS ym, COUNT(*) AS visits\nFROM browse\nGROUP BY 1\nORDER BY 1;`,
            instructions: 'Analyze website traffic trends by counting visits per month. This helps identify seasonal patterns and growth trends in your user base.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does strftime() do?',
                    options: [
                        'Formats date/time values',
                        'Counts strings',
                        'Joins strings',
                        'Deletes dates'
                    ],
                    correctIndex: 0,
                    explanation: 'strftime() formats date/time values into custom formats like YYYY-MM for year-month grouping.'
                },
                {
                    type: 'multiple-choice',
                    question: 'Why analyze data by month?',
                    options: [
                        'To make queries longer',
                        'To identify trends, seasonality, and growth patterns',
                        'To delete old data',
                        'Required by SQL'
                    ],
                    correctIndex: 1,
                    explanation: 'Time-based analysis reveals trends, seasonal patterns, growth/decline, and helps with forecasting.'
                }
            ]
        },
        // 21. Marketing Attribution
        {
            id: 21,
            title: 'Marketing Attribution',
            subtitle: 'Channel Performance',
            time: '',
            contentHtml: `
                <h1>Marketing Attribution</h1>
                <h2>Channel Performance Analysis</h2>
                <div class="lesson-text">
                    <p><strong>Marketing attribution</strong> helps you understand which marketing channels are driving the most valuable traffic and conversions.</p>
                    <p><strong>Why attribution matters:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Budget allocation:</strong> Invest more in channels that work</li>
                        <li><strong>ROI measurement:</strong> Calculate return on marketing spend</li>
                        <li><strong>Channel optimization:</strong> Improve underperforming channels</li>
                        <li><strong>Campaign planning:</strong> Scale successful strategies</li>
                    </ul>
                    <p><strong>Common attribution metrics:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>Traffic volume:</strong> How many visitors each channel brings</li>
                        <li><strong>Conversion rate:</strong> What percentage of visitors convert</li>
                        <li><strong>Revenue per visitor:</strong> Average value generated per visitor</li>
                        <li><strong>Cost per acquisition:</strong> Marketing spend divided by conversions</li>
                    </ul>
                    <p><strong>Real-world examples:</strong></p>
                    <ul class="lesson-list">
                        <li>Channel traffic: <code>SELECT utm_source, COUNT(DISTINCT user_id) FROM page_visits GROUP BY utm_source</code></li>
                        <li>Conversion by channel: <code>SELECT utm_source, COUNT(DISTINCT user_id) FROM purchases GROUP BY utm_source</code></li>
                        <li>Revenue attribution: <code>SELECT utm_source, SUM(total) FROM orders GROUP BY utm_source</code></li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Analyze marketing channel performance</li>
                        <li>Calculate conversion rates by channel</li>
                        <li>Understand attribution concepts</li>
                    </ul>

                    <h3>Common mistakes</h3>
                    <ul class="lesson-list">
                        <li>Not using DISTINCT with user counts</li>
                        <li>Mixing different attribution models</li>
                    </ul>
                </div>
            `,
            expectedQuery: 'SELECT utm_source, COUNT(DISTINCT user_id) AS num_users\nFROM page_visits\nGROUP BY utm_source\nORDER BY num_users DESC;',
            instructions: 'Analyze which marketing channels are driving the most unique visitors to your website. This helps optimize marketing spend and identify your most effective traffic sources.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What is marketing attribution?',
                    options: [
                        'Deleting marketing data',
                        'Tracking which marketing channels bring customers',
                        'Creating advertisements',
                        'Sending emails'
                    ],
                    correctIndex: 1,
                    explanation: 'Attribution tracks which marketing sources (Google, Facebook, email) drive traffic and conversions.'
                },
                {
                    type: 'multiple-choice',
                    question: 'What is a UTM parameter?',
                    options: [
                        'A type of database',
                        'A tracking code in URLs to identify traffic sources',
                        'A JOIN type',
                        'An aggregate function'
                    ],
                    correctIndex: 1,
                    explanation: 'UTM parameters (utm_source, utm_medium, utm_campaign) track where traffic comes from in URLs.'
                }
            ]
        },
        // 22. Final checkpoint
        {
            id: 22,
            title: 'Final Challenge',
            subtitle: 'Bring It All Together',
            time: '',
            contentHtml: `
                <h1>Final Challenge</h1>
                <h2>Bring It All Together</h2>
                <div class="lesson-text">
                    <p>Congratulations! You've learned the fundamentals of SQL. Now it's time to combine everything you've learned into a comprehensive analysis.</p>
                    <p><strong>This challenge combines:</strong></p>
                    <ul class="lesson-list">
                        <li><strong>JOINs:</strong> Connect users with their orders</li>
                        <li><strong>GROUP BY:</strong> Aggregate data by user</li>
                        <li><strong>HAVING:</strong> Filter groups based on aggregate results</li>
                        <li><strong>ORDER BY:</strong> Sort results by total spent</li>
                        <li><strong>Aggregate functions:</strong> SUM and COUNT</li>
                    </ul>
                    <p><strong>Business value:</strong></p>
                    <ul class="lesson-list">
                        <li>Identify your most valuable users</li>
                        <li>Understand customer behavior patterns</li>
                        <li>Make data-driven business decisions</li>
                        <li>Optimize marketing and product strategies</li>
                    </ul>
                    <p><strong>What you'll learn:</strong></p>
                    <ul class="lesson-list">
                        <li>How to combine multiple SQL concepts</li>
                        <li>Real-world data analysis techniques</li>
                        <li>Business intelligence best practices</li>
                        <li>Query optimization strategies</li>
                    </ul>

                    <h3>Learning goals</h3>
                    <ul class="lesson-list">
                        <li>Synthesize all SQL concepts learned</li>
                        <li>Write complex, real-world queries</li>
                        <li>Think like a data analyst</li>
                    </ul>

                    
                </div>
            `,
            expectedQuery: 'SELECT u.name, COUNT(o.id) AS order_count, SUM(o.total) AS total_spent\nFROM users u\nINNER JOIN orders o ON u.id = o.user_id\nGROUP BY u.id, u.name\nHAVING COUNT(o.id) >= 2\nORDER BY total_spent DESC;',
            instructions: 'Find users who have placed 2 or more orders, showing their order count and total spending, sorted by highest spenders first. This identifies your most valuable repeat users.',
            checkpoints: [
                {
                    type: 'multiple-choice',
                    question: 'What does this final query combine?',
                    options: [
                        'Only one SQL concept',
                        'JOINs, GROUP BY, HAVING, aggregates, and ORDER BY',
                        'Just basic SELECT',
                        'Only WHERE clauses'
                    ],
                    correctIndex: 1,
                    explanation: 'This comprehensive query uses multiple concepts you\'ve learned: JOINs, aggregates, GROUP BY, HAVING, and ORDER BY!'
                },
                {
                    type: 'multiple-choice',
                    question: 'Why is identifying repeat customers valuable?',
                    options: [
                        'It\'s not valuable',
                        'Repeat customers are more profitable and loyal',
                        'To delete them',
                        'Just for practice'
                    ],
                    correctIndex: 1,
                    explanation: 'Repeat customers have higher lifetime value, cost less to retain, and indicate product satisfaction!'
                }
            ]
        }
    ];
}
