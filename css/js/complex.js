const libraryCatalog = {
    name: "City Central Library",
    location: "Downtown",
    books: [
        {
            title: "The Hitchhiker's Guide to the Galaxy",
            author: "Douglas Adams",
            details: {
                pages: 200,
                genre: "Science Fiction",
                ISBN: "978-0345391803"
            },
            formats: ["Hardcover", "Paperback", "Audiobook"]
        },
        {
            title: "Pride and Prejudice",
            author: "Jane Austen",
            details: {
                pages: 350,
                genre: "Classic Fiction",
                ISBN: "978-0486284736"
            },
            formats: ["Paperback", "E-book"]
        }
    ],
    members: [
        {
            name: "John Doe",
            memberId: 12345,
            active: true
        },
        {
            name: "Jane Smith",
            memberId: 67890,
            active: false
        }
    ],
    isOperational: true,
    establishedYear: 1995
};
