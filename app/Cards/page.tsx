import { Truck, RotateCcw, Shield, Phone } from 'lucide-react';

const Cards = () => {
  const services = [
    {
      icon: <Truck className='w-8 h-8 text-gray-700' />,
      title: 'Free Shipping',
      description: 'Order above $200',
    },
    {
      icon: <RotateCcw className='w-8 h-8 text-gray-700' />,
      title: 'Money-back',
      description: '30 days guarantee',
    },
    {
      icon: <Shield className='w-8 h-8 text-gray-700' />,
      title: 'Secure Payments',
      description: 'Secured by Stripe',
    },
    {
      icon: <Phone className='w-8 h-8 text-gray-700' />,
      title: '24/7 Support',
      description: 'Phone and Email support',
    },
  ];

  return (
    <div className='bg-white py-6'>
      <div className='w-[80%] mx-auto px-2'>
        <div className='grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6'>
          {services.map((service, index) => (
            <div
              key={index}
              className='bg-[#F3F5F7] rounded-xl  shadow-sm border border-gray-100 p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300'
            >
              <div className='flex justify-center mb-4'>
                <div className='w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center shadow-inner'>
                  {service.icon}
                </div>
              </div>

              <h3 className='text-lg font-semibold text-gray-900 mb-2'>
                {service.title}
              </h3>

              <p className='text-gray-600 text-sm leading-relaxed'>
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Cards;
