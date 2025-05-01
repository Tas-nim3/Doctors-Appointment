import React, { useEffect, useState } from 'react';

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    useEffect(() => {
        fetch('/blogs.json')
            .then(res => res.json())
            .then(data => setBlogs(data))
            .catch(err => console.error("Failed to load blog data:", err));
    }, []);
    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <div className='text-center my-7'>
            <h1 className="text-center text-4xl font-bold text-gray-800 my-4">
                React Blogs
            </h1>
            <p className="mb-4 text-gray-500"> A simple and clear explanation of essential React concepts for better understanding.
            </p>
            
            </div>
            <div className="space-y-6">
                {blogs.map((blog) => (
                    <div key={blog.id} className="p-6 bg-white rounded-xl  hover:shadow-xl  duration-300 ease-in-out">
                        <h2 className="text-2xl font-semibold mb-4 text-gray-700">{blog.title}</h2>
                        <div className="my-4 border-t border-dashed border-gray-300"></div>
                        <p className='text-blue-400'> Answer: </p>
                        <p className="text-gray-600">{blog.content}</p>
                        <div className="my-4 border-t border-dashed border-gray-300"></div>
                    </div>
                ))}
            </div>
     </div>
    );
};

export default Blogs;
