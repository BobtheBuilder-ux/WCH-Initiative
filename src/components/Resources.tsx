import React from 'react';
import { BookOpen, Download, ExternalLink, FileText, Video, Headphones } from 'lucide-react';

const Resources = () => {
  const resourceCategories = [
    {
      title: 'Career Development',
      icon: BookOpen,
      color: 'blue',
      resources: [
        { name: 'Resume Building Guide', type: 'PDF', icon: FileText },
        { name: 'Interview Preparation Checklist', type: 'PDF', icon: FileText },
        { name: 'Networking Strategies', type: 'Video', icon: Video },
        { name: 'Professional Branding Workshop', type: 'Audio', icon: Headphones }
      ]
    },
    {
      title: 'Business Growth',
      icon: ExternalLink,
      color: 'purple',
      resources: [
        { name: 'Business Plan Template', type: 'PDF', icon: FileText },
        { name: 'Marketing Strategies for Small Business', type: 'Video', icon: Video },
        { name: 'Financial Planning Basics', type: 'PDF', icon: FileText },
        { name: 'Leadership Development Series', type: 'Audio', icon: Headphones }
      ]
    },
    {
      title: 'Industry Insights',
      icon: Download,
      color: 'green',
      resources: [
        { name: 'Market Trends Report 2025', type: 'PDF', icon: FileText },
        { name: 'Diversity in Tech Panel Discussion', type: 'Video', icon: Video },
        { name: 'Economic Outlook Webinar', type: 'Audio', icon: Headphones },
        { name: 'Industry Best Practices Guide', type: 'PDF', icon: FileText }
      ]
    }
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      blue: 'from-blue-100 to-blue-200 text-blue-600',
      purple: 'from-purple-100 to-purple-200 text-purple-600',
      green: 'from-green-100 to-green-200 text-green-600'
    };
    return colors[color as keyof typeof colors];
  };

  return (
    <section id="resources" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            Resources & Tools
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access valuable resources to accelerate your career growth and business development journey.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {resourceCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div key={index} className="bg-gray-50 rounded-2xl p-8">
                <div className="text-center mb-8">
                  <div className={`w-16 h-16 bg-gradient-to-br ${getColorClasses(category.color)} rounded-2xl flex items-center justify-center mx-auto mb-4`}>
                    <Icon className="h-8 w-8" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900">{category.title}</h3>
                </div>
                
                <div className="space-y-4">
                  {category.resources.map((resource, resourceIndex) => {
                    const ResourceIcon = resource.icon;
                    return (
                      <div key={resourceIndex} className="bg-white rounded-lg p-4 hover:shadow-md transition-shadow duration-200 cursor-pointer">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center">
                            <ResourceIcon className="h-5 w-5 text-gray-500 mr-3" />
                            <div>
                              <h4 className="text-sm font-medium text-gray-900">{resource.name}</h4>
                              <p className="text-xs text-gray-500">{resource.type}</p>
                            </div>
                          </div>
                          <Download className="h-4 w-4 text-gray-400" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Blog Section */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 lg:p-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-4">
              Visit Our Blog
            </h3>
            <p className="text-gray-600 mb-6">
              Stay updated with the latest insights, success stories, and industry trends on our blog.
            </p>
            <div className="inline-flex items-center bg-white px-6 py-3 rounded-lg shadow-sm mb-6">
              <span className="text-2xl font-bold text-blue-600 mr-2">3,000+</span>
              <span className="text-gray-700">Monthly Visitors</span>
            </div>
          </div>
          
          <div className="text-center">
            <a
              href="https://wealthandcareerhub.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg hover:from-blue-700 hover:to-purple-700 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Visit Our Blog
              <ExternalLink className="ml-2 h-5 w-5" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Resources;