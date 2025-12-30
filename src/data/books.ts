import type { Book } from '../types';

export const books: Book[] = [
    {
        id: 1,
        title: "Python for Beginners",
        author: "John Doe",
        price: 499.00,
        image: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&q=80&w=800",
        category: "Programming",
        rating: 4.5,
        description: "Master the basics of Python programming with this comprehensive guide suitable for absolute beginners."
    },
    {
        id: 2,
        title: "Advanced Robotics",
        author: "Jane Smith",
        price: 1200.00,
        image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&q=80&w=800",
        category: "Technology",
        rating: 4.8,
        description: "Deep dive into the world of autonomous systems, kinematics, and AI-driven robotics."
    },
    {
        id: 3,
        title: "The Art of Design",
        author: "Alan Art",
        price: 850.00,
        image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&q=80&w=800",
        category: "Design",
        rating: 4.7,
        description: "Explore the fundamental principles of design and how they shape the world around us."
    },
    {
        id: 4,
        title: "Engineering Physics",
        author: "Dr. A. Kumar",
        price: 350.00,
        image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&q=80&w=800",
        category: "Academic",
        rating: 4.2,
        description: "A textbook covering the core concepts of physics for engineering students."
    },
    {
        id: 5,
        title: "Modern AI Systems",
        author: "Sarah Connor",
        price: 950.00,
        image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
        category: "Technology",
        rating: 4.9,
        description: "Understanding the neural networks that power today's artificial intelligence."
    },
    {
        id: 6,
        title: "Creative Writing",
        author: "Emily Brontë",
        price: 299.00,
        image: "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&q=80&w=800",
        category: "Arts",
        rating: 4.6,
        description: "Unlock your creativity and learn to weave compelling stories."
    }
];
