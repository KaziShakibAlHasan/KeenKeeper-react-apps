import React from 'react';

const ErrorPage = () => {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center items-center px-6 py-12">
      <div className="text-center max-w-md">
        <h1 className="text-9xl font-extrabold text-green-600 animate-bounce">
          404
        </h1>
        
        <h2 className="text-3xl font-bold text-gray-800 mt-4 tracking-tight">
          Page Not Found
        </h2>
        
        <p className="text-base text-gray-500 mt-3 leading-relaxed">
          Sorry, the page you are looking for might have been removed, had its name changed, or is temporarily unavailable. Please check the URL.
        </p>

        <div className="mt-8 flex flex-row flex-wrap justify-center items-center gap-3">
          <button 
            onClick={() => window.location.href = '/'}
            className="inline-block w-max bg-green-600 hover:bg-green-700 text-white px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shadow-md transition-all duration-200"
          >
            Go to Homepage
          </button>
          
          <button 
            onClick={() => window.history.back()}
            className="inline-block w-max bg-white hover:bg-gray-100 text-gray-700 border border-gray-300 px-6 py-2.5 rounded-full text-sm font-semibold whitespace-nowrap shadow-sm transition-all duration-200"
          >
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default ErrorPage;