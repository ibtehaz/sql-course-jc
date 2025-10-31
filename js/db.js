// DatabaseService: wraps SQL.js and seeds the in-browser SQLite database
export class DatabaseService {
    constructor() {
        this.database = null;
    }

    async initialize() {
        const SQL = await initSqlJs({
            locateFile: file => `https://cdnjs.cloudflare.com/ajax/libs/sql.js/1.8.0/${file}`
        });
        this.database = new SQL.Database();
        this.createSampleData();
        return this.database;
    }

    exec(query) {
        if (!this.database) throw new Error('Database is not initialized');
        return this.database.exec(query);
    }

    // Avoid private class methods for wider browser support
    createSampleData() {
        // Core demo tables
        this.database.exec(`
            CREATE TABLE browse (
                id INTEGER PRIMARY KEY,
                user_id INTEGER,
                page VARCHAR(100),
                visit_date DATETIME,
                duration INTEGER
            );
        `);

        this.database.exec(`
            INSERT INTO browse (user_id, page, visit_date, duration) VALUES
            (1, 'home', '2024-01-15 10:30:00', 120),
            (2, 'courses', '2024-01-15 11:15:00', 300),
            (3, 'profile', '2024-01-15 12:00:00', 60),
            (4, 'home', '2024-01-15 14:20:00', 180),
            (5, 'lessons', '2024-01-15 15:45:00', 240),
            (6, 'courses', '2024-01-15 16:30:00', 90),
            (7, 'dashboard', '2024-01-15 17:00:00', 150),
            (8, 'profile', '2024-01-15 18:15:00', 75),
            (9, 'home', '2024-01-15 19:30:00', 200),
            (10, 'courses', '2024-01-15 20:00:00', 120),
            (11, 'lessons', '2024-01-16 09:00:00', 180),
            (12, 'home', '2024-01-16 10:30:00', 90),
            (13, 'courses', '2024-01-16 11:45:00', 210),
            (14, 'dashboard', '2024-01-16 13:00:00', 150),
            (15, 'profile', '2024-01-16 14:15:00', 60),
            (16, 'lessons', '2024-01-16 15:30:00', 300),
            (17, 'home', '2024-01-16 16:45:00', 120),
            (18, 'courses', '2024-01-16 18:00:00', 180),
            (19, 'dashboard', '2024-01-16 19:15:00', 90),
            (20, 'profile', '2024-01-16 20:30:00', 75),
            (21, 'lessons', '2024-01-17 08:00:00', 240),
            (22, 'home', '2024-01-17 09:30:00', 150),
            (23, 'courses', '2024-01-17 11:00:00', 270),
            (24, 'dashboard', '2024-01-17 12:30:00', 120),
            (25, 'profile', '2024-01-17 14:00:00', 90),
            (26, 'lessons', '2024-01-17 15:30:00', 210),
            (27, 'home', '2024-01-17 17:00:00', 180),
            (28, 'courses', '2024-01-17 18:30:00', 150),
            (29, 'dashboard', '2024-01-17 20:00:00', 120),
            (30, 'profile', '2024-01-17 21:30:00', 60);
        `);

        // Funnel tables
        this.database.exec(`
            CREATE TABLE checkout (
                id INTEGER PRIMARY KEY,
                user_id INTEGER,
                start_time DATETIME
            );
        `);

        this.database.exec(`
            INSERT INTO checkout (user_id, start_time) VALUES
            (1, '2024-01-15 10:40:00'),
            (2, '2024-01-15 11:20:00'),
            (3, '2024-01-15 12:10:00'),
            (5, '2024-01-15 15:55:00'),
            (7, '2024-01-15 17:15:00'),
            (9, '2024-01-15 19:45:00');
        `);

        this.database.exec(`
            CREATE TABLE purchase (
                id INTEGER PRIMARY KEY,
                user_id INTEGER,
                purchase_time DATETIME,
                amount DECIMAL(10,2)
            );
        `);

        this.database.exec(`
            INSERT INTO purchase (user_id, purchase_time, amount) VALUES
            (2, '2024-01-15 11:35:00', 75.50),
            (3, '2024-01-15 12:25:00', 19.99),
            (5, '2024-01-15 16:05:00', 120.00),
            (7, '2024-01-15 17:25:00', 49.00);
        `);

        // Users, products, employees, orders (for base lessons)
        this.database.exec(`
            CREATE TABLE users (
                id INTEGER PRIMARY KEY,
                name VARCHAR(100),
                email VARCHAR(100),
                age INTEGER,
                department VARCHAR(50)
            );
        `);

        this.database.exec(`
            INSERT INTO users (name, email, age, department) VALUES
            ('Alice Johnson', 'alice@example.com', 25, 'Engineering'),
            ('Bob Smith', 'bob@example.com', 30, 'Marketing'),
            ('Carol Davis', 'carol@example.com', 22, 'Engineering'),
            ('David Wilson', 'david@example.com', 35, 'Sales'),
            ('Eva Brown', 'eva@example.com', 28, 'Marketing'),
            ('Frank Miller', NULL, 45, 'Sales'),
            ('Grace Lee', 'grace@example.com', NULL, 'HR'),
            ('Henry Chen', NULL, 32, NULL),
            ('Ivy Taylor', 'ivy@example.com', 29, 'Marketing'),
            ('Jack Wilson', NULL, NULL, 'Engineering'),
            ('Karen White', 'karen@example.com', 27, 'Engineering'),
            ('Leo Martinez', 'leo@example.com', 33, 'Sales'),
            ('Maria Garcia', 'maria@example.com', 26, 'HR'),
            ('Nathan King', 'nathan@example.com', 31, 'Marketing'),
            ('Olivia Scott', 'olivia@example.com', 24, 'Engineering'),
            ('Paul Adams', NULL, 38, 'Sales'),
            ('Quinn Baker', 'quinn@example.com', 29, 'HR'),
            ('Rachel Green', 'rachel@example.com', 27, 'Marketing'),
            ('Sam Turner', 'sam@example.com', 34, 'Engineering'),
            ('Tina Moore', 'tina@example.com', 26, 'Sales'),
            ('Uma Patel', 'uma@example.com', 30, 'HR'),
            ('Victor Hall', NULL, 36, 'Marketing'),
            ('Wendy Clark', 'wendy@example.com', 28, 'Engineering'),
            ('Xavier Lewis', 'xavier@example.com', 32, 'Sales'),
            ('Yara Young', 'yara@example.com', 25, 'HR'),
            ('Zack Allen', 'zack@example.com', 31, 'Marketing'),
            ('Amy Wright', 'amy@example.com', 29, 'Engineering'),
            ('Ben Lopez', NULL, 37, 'Sales'),
            ('Cara Hill', 'cara@example.com', 23, 'HR'),
            ('Dan Cooper', 'dan@example.com', 33, 'Marketing');
        `);

        this.database.exec(`
            CREATE TABLE products (
                id INTEGER PRIMARY KEY,
                name VARCHAR(100),
                price DECIMAL(10,2),
                category VARCHAR(50)
            );
        `);

        this.database.exec(`
            INSERT INTO products (name, price, category) VALUES
            ('Laptop', 999.99, 'Electronics'),
            ('Mouse', 25.50, 'Electronics'),
            ('Keyboard', 75.00, 'Electronics'),
            ('Monitor', 299.99, 'Electronics'),
            ('Desk', 150.00, 'Furniture'),
            ('Chair', 89.99, 'Furniture'),
            ('Tablet', 499.99, 'Electronics'),
            ('Webcam', 79.99, 'Electronics'),
            ('Headphones', 149.99, 'Electronics'),
            ('Microphone', 89.99, 'Electronics'),
            ('USB Cable', 12.99, 'Electronics'),
            ('HDMI Cable', 19.99, 'Electronics'),
            ('Lamp', 45.00, 'Furniture'),
            ('Bookshelf', 120.00, 'Furniture'),
            ('File Cabinet', 180.00, 'Furniture'),
            ('Standing Desk', 450.00, 'Furniture'),
            ('Ergonomic Chair', 299.99, 'Furniture'),
            ('Footrest', 35.00, 'Furniture'),
            ('Monitor Stand', 55.00, 'Furniture'),
            ('Desk Organizer', 25.00, 'Furniture'),
            ('Wireless Keyboard', 89.99, 'Electronics'),
            ('Gaming Mouse', 69.99, 'Electronics'),
            ('Mousepad', 15.99, 'Electronics'),
            ('Laptop Stand', 45.00, 'Electronics'),
            ('Docking Station', 199.99, 'Electronics'),
            ('External SSD', 129.99, 'Electronics');
        `);

        this.database.exec(`
            CREATE TABLE employees (
                id INTEGER PRIMARY KEY,
                name VARCHAR(100),
                salary DECIMAL(10,2),
                department VARCHAR(50)
            );
        `);

        this.database.exec(`
            INSERT INTO employees (name, salary, department) VALUES
            ('John Doe', 75000.00, 'Engineering'),
            ('Jane Smith', 65000.00, 'Marketing'),
            ('Mike Johnson', 80000.00, 'Engineering'),
            ('Sarah Davis', 70000.00, 'Sales'),
            ('Tom Wilson', 60000.00, 'Marketing'),
            ('Lisa Brown', 85000.00, 'Engineering'),
            ('Robert Taylor', 72000.00, 'Sales'),
            ('Emily White', 68000.00, 'HR'),
            ('Daniel Martinez', 90000.00, 'Engineering'),
            ('Jessica Garcia', 64000.00, 'Marketing'),
            ('Christopher Lee', 78000.00, 'Sales'),
            ('Amanda Clark', 82000.00, 'Engineering'),
            ('Matthew Hall', 66000.00, 'HR'),
            ('Ashley Young', 71000.00, 'Marketing'),
            ('James King', 88000.00, 'Engineering'),
            ('Nicole Wright', 69000.00, 'Sales'),
            ('Andrew Lopez', 73000.00, 'HR'),
            ('Samantha Hill', 76000.00, 'Marketing'),
            ('Joshua Green', 91000.00, 'Engineering'),
            ('Lauren Adams', 67000.00, 'Sales'),
            ('Ryan Nelson', 74000.00, 'HR'),
            ('Megan Carter', 79000.00, 'Marketing'),
            ('Brandon Mitchell', 86000.00, 'Engineering'),
            ('Stephanie Roberts', 70000.00, 'Sales'),
            ('Tyler Turner', 65000.00, 'HR'),
            ('Rachel Phillips', 77000.00, 'Marketing');
        `);

        this.database.exec(`
            CREATE TABLE orders (
                id INTEGER PRIMARY KEY,
                user_id INTEGER,
                total DECIMAL(10,2),
                order_date DATETIME
            );
        `);

        this.database.exec(`
            INSERT INTO orders (user_id, total, order_date) VALUES
            (1, 150.00, '2024-01-10 10:30:00'),
            (2, 75.50, '2024-01-11 14:20:00'),
            (1, 200.00, '2024-01-12 09:15:00'),
            (3, 99.99, '2024-01-13 16:45:00'),
            (2, 125.00, '2024-01-14 11:30:00'),
            (4, 180.00, '2024-01-15 13:00:00'),
            (5, 220.00, '2024-01-16 10:45:00'),
            (3, 165.50, '2024-01-17 15:30:00'),
            (6, 95.00, '2024-01-18 12:00:00'),
            (7, 210.00, '2024-01-19 14:15:00'),
            (8, 145.00, '2024-01-20 09:30:00'),
            (4, 175.50, '2024-01-21 16:00:00'),
            (9, 130.00, '2024-01-22 11:45:00'),
            (10, 190.00, '2024-01-23 13:30:00'),
            (5, 155.00, '2024-01-24 10:00:00'),
            (11, 240.00, '2024-01-25 14:45:00'),
            (12, 115.50, '2024-01-26 12:30:00'),
            (6, 205.00, '2024-01-27 15:15:00'),
            (13, 170.00, '2024-01-28 09:00:00'),
            (14, 195.00, '2024-01-29 16:30:00'),
            (7, 135.50, '2024-01-30 11:00:00'),
            (15, 225.00, '2024-01-31 13:45:00'),
            (8, 160.00, '2024-02-01 10:30:00'),
            (16, 185.00, '2024-02-02 14:00:00'),
            (9, 140.50, '2024-02-03 12:15:00');
        `);

        // Churn demo table
        this.database.exec(`
            CREATE TABLE pro_users (
                user_id INTEGER,
                signup_date DATE,
                cancel_date DATE
            );
        `);

        this.database.exec(`
            INSERT INTO pro_users (user_id, signup_date, cancel_date) VALUES
            (101, '2017-01-10', NULL),
            (102, '2017-02-05', '2017-03-10'),
            (103, '2017-02-20', NULL),
            (104, '2017-01-15', '2017-03-28'),
            (105, '2017-03-02', NULL),
            (106, '2017-01-01', '2017-02-15'),
            (107, '2017-02-01', '2017-04-02'),
            (108, '2017-01-25', '2017-03-05');
        `);

        // Traffic attribution table
        this.database.exec(`
            CREATE TABLE page_visits (
                id INTEGER PRIMARY KEY,
                user_id INTEGER,
                utm_source VARCHAR(50),
                visit_date DATE
            );
        `);

        this.database.exec(`
            INSERT INTO page_visits (user_id, utm_source, visit_date) VALUES
            (1, 'google', '2024-01-10'),
            (2, 'facebook', '2024-01-11'),
            (3, 'google', '2024-01-12'),
            (4, 'twitter', '2024-01-13'),
            (5, 'direct', '2024-01-14'),
            (6, 'google', '2024-01-15'),
            (7, 'facebook', '2024-01-16'),
            (8, 'google', '2024-01-17'),
            (9, 'newsletter', '2024-01-18'),
            (10, 'facebook', '2024-01-19');
        `);
    }
}


