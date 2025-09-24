import React from 'react';
import { Target, Users, Award, Lightbulb } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Target,
      title: 'Our Mission',
      description: 'To promote culture, support career growth, and empower minority business owners and professionals through meaningful connections and opportunities.'
    },
    {
      icon: Users,
      title: 'Community Focus',
      description: 'Building a diverse and inclusive network where professionals can connect, collaborate, and thrive together in their respective industries.'
    },
    {
      icon: Award,
      title: 'Proven Success',
      description: 'Our flagship Business and Career Network event on March 17, 2025, successfully brought together entrepreneurs and professionals for impactful networking.'
    },
    {
      icon: Lightbulb,
      title: 'Future Vision',
      description: 'Expanding our initiatives to create even more opportunities for growth, mentorship, and business development in the coming years.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            About WCH Initiative
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Formerly known as Wealth and Career Hub, we've evolved to better serve our community with expanded programs and deeper impact.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {values.map((value, index) => {
            const Icon = value.icon;
            return (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:from-blue-200 group-hover:to-purple-200 transition-all duration-300">
                  <Icon className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 lg:p-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-6">
                Opening Doors for Growth
              </h3>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Together, we can continue to open doors for individuals and businesses seeking opportunities for growth. Our commitment extends beyond networking events to creating lasting partnerships and meaningful professional relationships.
              </p>
              <div className="space-y-4">
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Professional development workshops</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Mentorship programs</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-blue-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Business collaboration opportunities</span>
                </div>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-purple-600 rounded-full mr-3"></div>
                  <span className="text-gray-700">Cultural celebration events</span>
                </div>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Team collaboration"
                className="rounded-xl shadow-lg"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;