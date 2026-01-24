import { promises as fs } from 'fs';
import path from 'path';

export interface BlogPost {
    id: string;
    title: string;
    excerpt: string;
    content: string;
    image: string;
    date: string;
    category: string;
    readTime: string;
    tags: string[];
}

const DATA_FILE = path.join(process.cwd(), 'src/lib/blogs.json');

// Initial Data
const initialBlogs: BlogPost[] = [
    {
        id: "1",
        title: "Considering Women's Leadership On International Women's Day",
        excerpt: "Indulging in a professional training or advanced education course can be a daunting task...",
        content: `
            <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Familiarize Yourself With The Available Modes Of Learning</h2>
            <p>Indulging in a professional training or advanced education course can be a daunting task. However, familiarizing yourself with the available modes of learning can help you make an informed decision that suits your needs and schedule...</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Practice Exams</h2>
            <p>Practice exams give learners the chance to put their knowledge to the test – literally. By taking through exercises that are likely to appear on the certification exam, they’ll get a good sense of how prepared they are and identify any gaps in their knowledge.</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Virtual Lab Environments</h2>
            <p>IT staff in small to medium sized businesses often find it hard to navigate lab environments that may be expensive or difficult to maintain. Virtual labs give them a safe space to test and learn without risking downtime or equipment damage.</p>
            <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">Maximize The Support Your Company And Managers Provide</h2>
            <p>While taking steps to advance your career is largely a personal journey, your company and managers can play a key role in your success. Talk to them about your goals and ask for support in terms of time, budget, or mentorship.</p>
        `,
        image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200",
        date: "2022-01-10",
        category: "Technology",
        readTime: "10 min read",
        tags: ["Business", "Success", "News"],
    },
    {
        id: "2",
        title: "Want To Succeed In Real Estate? Focus On These Habits",
        excerpt: "A fairy tale (alternative names include fairytale, fairy story, magic tale, or wonder tale) is a short story that belongs to the folklore genre...",
        content: "<p>Success in real estate requires consistent habits and a deep understanding of market trends...</p>",
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600",
        date: "2022-01-10",
        category: "Strategy",
        readTime: "5 min read",
        tags: ["Strategy", "Growth"],
    },
];

async function ensureDataFile() {
    try {
        await fs.access(DATA_FILE);
    } catch {
        // File doesn't exist, create with initial data
        await fs.writeFile(DATA_FILE, JSON.stringify(initialBlogs, null, 2));
    }
}

export async function getBlogs(): Promise<BlogPost[]> {
    await ensureDataFile();
    const data = await fs.readFile(DATA_FILE, 'utf8');
    const blogs: BlogPost[] = JSON.parse(data);
    // Sort by date descending
    return blogs.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function getPaginatedBlogs(page: number, limit: number, query?: string): Promise<{ blogs: BlogPost[], totalPages: number }> {
    let allBlogs = await getBlogs();

    if (query) {
        const q = query.toLowerCase();
        allBlogs = allBlogs.filter(post =>
            post.title.toLowerCase().includes(q) ||
            post.excerpt.toLowerCase().includes(q) ||
            post.category.toLowerCase().includes(q) ||
            post.tags.some(tag => tag.toLowerCase().includes(q))
        );
    }

    const start = (page - 1) * limit;
    const blogs = allBlogs.slice(start, start + limit);
    const totalPages = Math.ceil(allBlogs.length / limit);
    return { blogs, totalPages };
}

export async function getBlogById(id: string): Promise<BlogPost | undefined> {
    const blogs = await getBlogs();
    return blogs.find(b => b.id === id);
}

export async function getAdjacentBlogs(id: string): Promise<{ older: BlogPost | null, newer: BlogPost | null }> {
    const blogs = await getBlogs(); // Sorted by date DESC
    const index = blogs.findIndex(b => b.id === id);
    if (index === -1) return { older: null, newer: null };

    return {
        older: index < blogs.length - 1 ? blogs[index + 1] : null,
        newer: index > 0 ? blogs[index - 1] : null
    };
}

export async function addBlog(blog: Omit<BlogPost, 'id' | 'date' | 'readTime'>): Promise<BlogPost> {
    await ensureDataFile();
    const blogs = await getBlogs();

    const newBlog: BlogPost = {
        ...blog,
        id: (blogs.length + 1).toString(),
        date: new Date().toISOString().split('T')[0],
        readTime: "5 min read", // default
    };

    blogs.push(newBlog);
    await fs.writeFile(DATA_FILE, JSON.stringify(blogs, null, 2));
    return newBlog;
}
