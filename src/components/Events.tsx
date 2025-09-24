import React from 'react';
import { Calendar, MapPin, Users, Clock, ArrowRight } from 'lucide-react';

const Events = () => {
  const featuredEvent = {
    title: 'Business and Career Network',
    date: 'March 17, 2025',
    status: 'Successfully Completed',
    description: 'Our flagship event brought together individuals and entrepreneurs to connect, collaborate, and thrive. This impactful networking event set the foundation for future growth and partnerships.',
    attendees: '200+',
    image: 'https://images.pexels.com/photos/1181406/pexels-photo-1181406.jpeg?auto=compress&cs=tinysrgb&w=800'
  };

  const upcomingEvents = [
    {
      title: 'Professional Development Workshop',
      date: 'April 15, 2025',
      time: '6:00 PM - 8:00 PM',
      location: 'Virtual Event',
      type: 'Workshop',
      description: 'Learn essential skills for career advancement and professional growth.'
    },
    {
      title: 'Minority Business Showcase',
      date: 'May 20, 2025',
      time: '2:00 PM - 6:00 PM',
      location: 'Downtown Convention Center',
      type: 'Showcase',
      description: 'Celebrate and support minority-owned businesses in our community.'
    },
    {
      title: 'Networking Mixer',
      date: 'June 10, 2025',
      time: '7:00 PM - 9:00 PM',
      location: 'Rooftop Venue',
      type: 'Networking',
      description: 'Connect with like-minded professionals in a relaxed atmosphere.'
    }
  ];

  return (
    <section id="events" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Our Events
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Building connections through meaningful events that empower growth and foster collaboration.
          </p>
        </div>

        {/* Featured Event */}
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-16">
          <div className="grid lg:grid-cols-2">
            <div className="relative">
              <img
                src={featuredEvent.image}
                alt={featuredEvent.title}
                className="w-full h-64 lg:h-full object-cover"
              />
              <div className="absolute top-4 left-4">
                <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                  {featuredEvent.status}
                </span>
              </div>
            </div>
            <div className="p-8 lg:p-12">
              <div className="mb-4">
                <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
                  {featuredEvent.title}
                </h3>
                <div className="flex items-center text-gray-600 mb-4">
                  <Calendar className="h-5 w-5 mr-2" />
                  <span>{featuredEvent.date}</span>
                </div>
              </div>
              <p className="text-gray-600 mb-6 leading-relaxed">
                {featuredEvent.description}
              </p>
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <Users className="h-5 w-5 text-blue-600 mr-2" />
                  <span className="text-gray-700">{featuredEvent.attendees} Attendees</span>
                </div>
                <button className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium">
                  View Highlights
                  <ArrowRight className="ml-2 h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Upcoming Events
          </h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
                <div className="mb-4">
                  <div className="inline-block bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium mb-3">
                    {event.type}
                  </div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-2">
                    {event.title}
                  </h4>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex items-center text-gray-600">
                    <Calendar className="h-4 w-4 mr-2" />
                    <span className="text-sm">{event.date}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <Clock className="h-4 w-4 mr-2" />
                    <span className="text-sm">{event.time}</span>
                  </div>
                  <div className="flex items-center text-gray-600">
                    <MapPin className="h-4 w-4 mr-2" />
                    <span className="text-sm">{event.location}</span>
                  </div>
                </div>
                
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {event.description}
                </p>
                
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-2 px-4 rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 font-medium">
                  Register Now
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Events;