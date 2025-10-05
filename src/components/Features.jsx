import React from 'react';
import { Mic, FileText, Brain, Trophy } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <Mic className="text-blue-600" size={32} />,
      title: 'Speaking Practice',
      description: 'Real-time speaking sessions with certified trainers. Practice with AI-powered feedback and improve pronunciation.',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: <FileText className="text-purple-600" size={32} />,
      title: 'Mock Tests',
      description: 'Full-length IELTS mock tests simulating real exam conditions. Get instant scores and detailed analysis.',
      color: 'from-purple-500 to-purple-600'
    },
    {
      icon: <Brain className="text-pink-600" size={32} />,
      title: 'AI Band Predictor',
      description: 'Advanced AI technology predicts your band score with 95% accuracy. Track progress in real-time.',
      color: 'from-pink-500 to-pink-600'
    },
    {
      icon: <Trophy className="text-amber-600" size={32} />,
      title: 'Success Guarantee',
      description: 'Achieve your target score or get free extended coaching. 95% students score Band 7+ in first attempt.',
      color: 'from-amber-500 to-amber-600'
    }
  ];

  return (
    <section id="courses" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Why Choose IELTS Pro?
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Experience world-class IELTS preparation with cutting-edge technology 
            and expert guidance
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl card-hover border border-gray-100"
            >
              <div className={`bg-gradient-to-br ${feature.color} w-16 h-16 rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your IELTS Journey?
          </h3>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of successful students who achieved their dream scores
          </p>
          <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
            Book Free Consultation
          </button>
        </div>
      </div>
    </section>
  );
};

export default Features;