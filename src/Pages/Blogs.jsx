import React, { useEffect, useState } from 'react';
import { ScaleLoader } from 'react-spinners';

const Blogs = () => {
    const [blogs, setBlogs] = useState([]);
    const [loading, setLoading] = useState(true);  

    useEffect(() => {
        fetch('/qus.json')
            .then(res => res.json())
            .then(data => {
                setBlogs(data);
                setLoading(false); 
            })
            .catch(err => {
                console.error("Failed to load blog data:", err);
                setLoading(false); 
            });
    }, []);

    return (
        <div className="max-w-7xl mx-auto px-4 py-6">
            <div className='text-center my-7'>
                <h1 className="text-4xl font-bold text-gray-800 my-4">React Blogs</h1>
                <p className="mb-4 text-gray-500">
                    A simple and clear explanation of essential React concepts for better understanding.
                </p>
            </div>

            {loading ? (
                <div className="flex justify-center items-center mt-[100px] h-40">
                    <ScaleLoader color="black" />
                </div>
            ) : (
                <div className="space-y-6">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="p-6 bg-white rounded-xl hover:shadow-xl duration-300 ease-in-out">
                            <h2 className="text-2xl font-semibold mb-4 text-gray-700">{blog.title}</h2>
                            <div className="my-4 border-t border-dashed border-gray-300"></div>
                            <p className='text-blue-400'>Answer:</p>
                            <p className="text-gray-600">{blog.content}</p>
                            <div className="my-4 border-t border-dashed border-gray-300"></div>
                            <p>📅 Added at:{blog.date}</p>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Blogs;
