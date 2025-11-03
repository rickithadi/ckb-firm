import React from 'react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="relative bg-gradient-to-br from-primary/10 via-white to-secondary/5 py-24 sm:py-32 lg:py-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 space-y-6 lg:space-y-8">
            <Link to="/">
              <img
                src="http://www.ckbfirm.com/wp-content/uploads/2015/08/unnamed.gif"
                alt="My CMS"
                className="w-full max-w-[300px] lg:max-w-none rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              />
            </Link>
            <div className="space-y-4 md:space-y-6">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold leading-tight bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                [![](http://www.ckbfirm.com/wp-content/uploads/2015/08/unnamed.gif)](https://www.ckbfirm.com/ "My CMS")
              </h1>
              <p className="text-base md:text-lg text-gray-700">
                [![](http://www.ckbfirm.com/wp-content/uploads/2015/08/unnamed.gif)](https://www.ckbfirm.com/ "My CMS")
              </p>
              <div className="flex items-center space-x-4">
                <Link
                  to="/"
                  className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 focus:ring-4 focus:ring-primary/25 transition-all"
                >
                  Get Started
                </Link>
                <Link
                  to="/"
                  className="border-2 border-primary text-primary px-6 py-3 rounded-lg font-semibold hover:bg-primary hover:text-white transition-all"
                >
                  Learn More
                </Link>
              </div>
            </div>
          </div>
          <div className="lg:w-1/2 mb-8 lg:mb-0 flex justify-center">
            <Link to="/">
              <img
                src="http://www.ckbfirm.com/wp-content/uploads/2015/08/unnamed.gif"
                alt="My CMS"
                className="w-full max-w-[500px] lg:max-w-none rounded-xl shadow-lg hover:scale-105 transition-transform duration-300"
              />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;