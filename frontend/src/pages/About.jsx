import React from 'react';

const About = () => {
  return (
    <div className="pt-32 pb-20 max-w-4xl mx-auto px-4 text-center">
      <h1 className="text-4xl font-bold text-gray-900 mb-8">About DigitalHub</h1>
      <p className="text-xl text-gray-600 mb-8 leading-relaxed">
        We are a community-driven marketplace dedicated to providing the highest quality digital assets and premium services. 
        Whether you are a developer looking for UI kits or a creator searching for the next big course, we've got you covered.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-2">Quality First</h3>
          <p className="text-gray-500">Every product is hand-vetted by our team.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-2">Secure Payments</h3>
          <p className="text-gray-500">Industry-standard encryption for your safety.</p>
        </div>
        <div className="p-6 bg-white rounded-2xl shadow-sm border border-gray-100">
          <h3 className="font-bold text-lg mb-2">24/7 Support</h3>
          <p className="text-gray-500">We are always here to help you grow.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
