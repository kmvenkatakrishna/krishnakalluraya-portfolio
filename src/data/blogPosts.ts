export const blogPosts = [
    {
      id: '1',
      title: 'Building Scalable REST APIs with Node.js',
      excerpt: 'Learn best practices for creating robust and scalable REST APIs using Node.js and Express framework.',
      content: `
        <h2>Introduction</h2>
        <p>Building scalable REST APIs is crucial for modern web applications. In this post, we'll explore best practices for creating robust and scalable REST APIs using Node.js and Express framework.</p>
        
        <h2>Key Principles</h2>
        <p>When building APIs, it's important to follow these principles:</p>
        <ul>
          <li><strong>Statelessness:</strong> Each request should contain all information needed to process it</li>
          <li><strong>Proper HTTP Methods:</strong> Use GET, POST, PUT, DELETE appropriately</li>
          <li><strong>Clear Resource Naming:</strong> Use intuitive and consistent endpoint names</li>
          <li><strong>Error Handling:</strong> Implement comprehensive error handling with meaningful messages</li>
        </ul>
  
        <h2>Implementation</h2>
        <p>Here's a basic example of setting up an Express server:</p>
        <pre><code>const express = require('express');
  const app = express();
  
  app.use(express.json());
  
  app.get('/api/users', (req, res) => {
    // Return users
  });
  
  app.listen(3000, () => {
    console.log('Server running on port 3000');
  });</code></pre>
  
        <h2>Best Practices</h2>
        <p>Always implement proper validation, authentication, and rate limiting to ensure your API is secure and performant.</p>
      `,
      date: '2024-03-15',
      readTime: '8 min',
      category: 'Backend',
    },
    {
      id: '2',
      title: 'State Management in React: Redux vs Context',
      excerpt: 'A comprehensive comparison of Redux and Context API for managing state in React applications.',
      content: `
        <h2>Overview</h2>
        <p>Choosing the right state management solution is critical for React applications. Let's compare Redux and Context API.</p>
        
        <h2>Redux</h2>
        <p>Redux provides a centralized store with predictable state updates through actions and reducers.</p>
        
        <h2>Context API</h2>
        <p>Context API is built into React and perfect for simpler state management needs.</p>
        
        <h2>When to Use What</h2>
        <p>Use Context for theme, auth, and simple shared state. Use Redux for complex state logic and time-travel debugging.</p>
      `,
      date: '2024-03-10',
      readTime: '12 min',
      category: 'Frontend',
    },
    {
      id: '3',
      title: 'MongoDB Performance Optimization Tips',
      excerpt: 'Essential strategies and techniques to optimize your MongoDB database performance and queries.',
      content: `
        <h2>Introduction</h2>
        <p>Optimizing MongoDB performance is essential for scalable applications.</p>
        
        <h2>Indexing Strategies</h2>
        <p>Proper indexing can dramatically improve query performance. Always create indexes on frequently queried fields.</p>
        
        <h2>Query Optimization</h2>
        <p>Use projection to limit returned fields and avoid fetching unnecessary data.</p>
      `,
      date: '2024-03-05',
      readTime: '10 min',
      category: 'Database',
    },
    {
      id: '4',
      title: 'TypeScript Best Practices for React Developers',
      excerpt: 'Essential TypeScript patterns and practices to write better React applications with type safety.',
      date: '2024-03-01',
      readTime: '15 min',
      category: 'Frontend',
      content: `
        <h2>Introduction</h2>
        <p>TypeScript has become essential for React development. This guide covers the best practices.</p>
        
        <h2>Type Safety</h2>
        <p>Always define proper types for your props and state to catch errors early.</p>
      `,
    },
    {
      id: '5',
      title: 'Microservices Architecture with Docker',
      excerpt: 'A complete guide to building and deploying microservices using Docker containers.',
      date: '2024-02-25',
      readTime: '20 min',
      category: 'DevOps',
      content: `
        <h2>Introduction</h2>
        <p>Microservices architecture enables building scalable, maintainable applications.</p>
        
        <h2>Docker Basics</h2>
        <p>Learn how to containerize your services for consistent deployment.</p>
      `,
    },
    {
      id: '6',
      title: 'WebSocket Real-Time Communication',
      excerpt: 'Implementing real-time features in web applications using WebSocket technology.',
      date: '2024-02-20',
      readTime: '10 min',
      category: 'Backend',
      content: `
        <h2>Introduction</h2>
        <p>WebSockets enable bi-directional real-time communication between client and server.</p>
        
        <h2>Implementation</h2>
        <p>Learn how to implement WebSocket connections in Node.js.</p>
      `,
    },
  ];