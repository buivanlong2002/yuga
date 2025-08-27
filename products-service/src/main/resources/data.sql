-- Sample data for products table - Bookstore focused
INSERT INTO products (name, description, price, category, image_url, stock_quantity, sales_rank, created_at, updated_at) VALUES
-- Books Category
('The Great Gatsby', 'Classic novel by F. Scott Fitzgerald about the American Dream', 12.99, 'Books', 'https://example.com/gatsby.jpg', 200, 95, NOW(), NOW()),
('1984 by George Orwell', 'Dystopian novel about totalitarian society and surveillance', 10.99, 'Books', 'https://example.com/1984.jpg', 150, 90, NOW(), NOW()),
('To Kill a Mockingbird', 'Harper Lee\'s masterpiece about racial injustice in the American South', 11.99, 'Books', 'https://example.com/mockingbird.jpg', 180, 88, NOW(), NOW()),
('Pride and Prejudice', 'Jane Austen\'s classic romance novel', 9.99, 'Books', 'https://example.com/pride-prejudice.jpg', 120, 85, NOW(), NOW()),
('The Catcher in the Rye', 'J.D. Salinger\'s coming-of-age novel', 13.99, 'Books', 'https://example.com/catcher-rye.jpg', 100, 82, NOW(), NOW()),
('Lord of the Flies', 'William Golding\'s allegorical novel about human nature', 8.99, 'Books', 'https://example.com/lord-flies.jpg', 90, 80, NOW(), NOW()),
('Animal Farm', 'George Orwell\'s political allegory', 7.99, 'Books', 'https://example.com/animal-farm.jpg', 110, 78, NOW(), NOW()),
('The Hobbit', 'J.R.R. Tolkien\'s fantasy adventure novel', 14.99, 'Books', 'https://example.com/hobbit.jpg', 80, 85, NOW(), NOW()),
('The Alchemist', 'Paulo Coelho\'s inspirational novel about following dreams', 15.99, 'Books', 'https://example.com/alchemist.jpg', 95, 92, NOW(), NOW()),
('The Little Prince', 'Antoine de Saint-Exupéry\'s philosophical tale', 12.99, 'Books', 'https://example.com/little-prince.jpg', 130, 87, NOW(), NOW()),
('Harry Potter and the Sorcerer\'s Stone', 'J.K. Rowling\'s magical adventure', 16.99, 'Books', 'https://example.com/harry-potter1.jpg', 200, 98, NOW(), NOW()),
('The Hunger Games', 'Suzanne Collins\' dystopian novel', 13.99, 'Books', 'https://example.com/hunger-games.jpg', 160, 89, NOW(), NOW()),
('The Fault in Our Stars', 'John Green\'s young adult romance', 11.99, 'Books', 'https://example.com/fault-stars.jpg', 140, 86, NOW(), NOW()),
('Gone Girl', 'Gillian Flynn\'s psychological thriller', 14.99, 'Books', 'https://example.com/gone-girl.jpg', 75, 84, NOW(), NOW()),
('The Girl on the Train', 'Paula Hawkins\' mystery thriller', 12.99, 'Books', 'https://example.com/girl-train.jpg', 85, 81, NOW(), NOW()),

-- Stationery Category
('Premium Fountain Pen', 'Luxury fountain pen with gold nib', 89.99, 'Stationery', 'https://example.com/fountain-pen.jpg', 50, 70, NOW(), NOW()),
('Leather Journal', 'Handcrafted leather-bound journal', 29.99, 'Stationery', 'https://example.com/leather-journal.jpg', 100, 75, NOW(), NOW()),
('Calligraphy Set', 'Complete calligraphy kit with ink and paper', 45.99, 'Stationery', 'https://example.com/calligraphy-set.jpg', 60, 68, NOW(), NOW()),
('Bookmark Collection', 'Set of 10 beautiful bookmarks', 8.99, 'Stationery', 'https://example.com/bookmarks.jpg', 200, 72, NOW(), NOW()),
('Reading Light', 'LED reading light with adjustable brightness', 19.99, 'Stationery', 'https://example.com/reading-light.jpg', 80, 65, NOW(), NOW()),

-- Electronics (E-readers)
('Kindle Paperwhite', 'Amazon Kindle e-reader with backlight', 129.99, 'Electronics', 'https://example.com/kindle.jpg', 40, 88, NOW(), NOW()),
('Kobo Clara HD', 'Kobo e-reader with 6-inch HD screen', 119.99, 'Electronics', 'https://example.com/kobo.jpg', 35, 82, NOW(), NOW()); 