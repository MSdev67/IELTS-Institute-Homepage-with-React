import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Priya Sharma',
      score: 'Band 8.5',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      text: 'IELTS Pro transformed my preparation journey! The speaking practice sessions and AI feedback helped me achieve Band 8.5. Highly recommend to anyone serious about IELTS.',
      country: 'Moving to Canada'
    },
    {
      name: 'Rahul Verma',
      score: 'Band 8.0',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      text: 'The mock tests were incredibly accurate and the trainers provided excellent guidance. I scored Band 8 in my first attempt. Thank you IELTS Pro!',
      country: 'Studying in UK'
    },
    {
      name: 'Anjali Patel',
      score: 'Band 9.0',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      text: 'Achieved Band 9 with their expert guidance! The personalized feedback and comprehensive study materials made all the difference. Best investment ever!',
      country: 'Working in Australia'
    }
  ];

  return (
    <section id="success-stories" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Hear from students who achieved their dream IELTS scores with us
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl card-hover relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6 opacity-10">
                <Quote size={60} className="text-blue-600" />
              </div>

              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={20}
                    className="text-yellow-400 fill-yellow-400"
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="text-gray-700 leading-relaxed mb-6 relative z-10">
                "{testimonial.text}"
              </p>

              {/* Profile */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full border-4 border-blue-100"
                />
                <div className="ml-4">
                  <h4 className="font-bold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.country}</p>
                  <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 text-white px-3 py-1 rounded-full text-xs font-semibold mt-1">
                    {testimonial.score}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Bar */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                10,000+
              </div>
              <div className="text-gray-600 mt-2">Happy Students</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                8.2
              </div>
              <div className="text-gray-600 mt-2">Average Band Score</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                95%
              </div>
              <div className="text-gray-600 mt-2">Success Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                50+
              </div>
              <div className="text-gray-600 mt-2">Expert Trainers</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;