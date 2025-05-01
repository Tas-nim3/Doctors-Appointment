import React from 'react';

const Blogs = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 py-6 bg-gray-50">
            <h1 className="text-center text-4xl font-bold text-gray-800 mb-8">
                React Blog: Understanding Key Concepts
            </h1>
            
            <div className="space-y-6">
             
                <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-700">
                        What is useState and how does it work in React?
                    </h2>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                    <p className="text-gray-600">
                        useState is a React hook that allows you to add state to your functional components. It returns a state variable and a function to update it. When the state changes, the component re-renders to reflect the new state.
                    </p>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                </div>

           
                <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-700">
                        What is the purpose of useEffect in React?
                    </h2>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                    <p className="text-gray-600">
                        useEffect is a hook that lets you perform side effects in your components. It runs after every render and can be used for tasks like fetching data, setting up subscriptions, or manually changing the DOM.
                    </p>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                </div>

               
                <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-700">
                        What is a custom hook in React and when should you use one?
                    </h2>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                    <p className="text-gray-600">
                        A custom hook is a function that allows you to reuse stateful logic across multiple components. You should use them when you have logic that is shared between different components and want to keep your components clean and maintainable.
                    </p>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                </div>

              
                <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-700">
                        Difference between controlled and uncontrolled components? Which one is better?
                    </h2>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                    <p className="text-gray-600">
                        In a controlled component, form data is managed by React state, while in an uncontrolled component, the DOM itself handles the data. Controlled components are usually preferred because they provide more control over the data and behavior.
                    </p>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                </div>

                <div className="p-6 bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 ease-in-out">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-700">
                        Tell us something about useFormStatus explore and explain
                    </h2>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                    <p className="text-gray-600">
                        useFormStatus is a React hook provided by the HTML5 form functionality, often used in combination with the element. It returns the form status, such as whether the form is submitting or if it’s valid, making it easier to handle form submissions in a declarative way.
                    </p>
                    <div className="my-4 border-t border-dashed border-gray-300"></div>

                </div>
            </div>
        </div>
    );
};

export default Blogs;
