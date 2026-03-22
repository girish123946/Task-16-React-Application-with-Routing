const Services = () => {
  const services = [
    {
      icon: "🚚",
      title: "Fast Delivery",
      desc: "Get food within 30 minutes"
    },
    {
      icon: "🍔",
      title: "Top Restaurants",
      desc: "Partnered with premium restaurants"
    },
    {
      icon: "💳",
      title: "Easy Payment",
      desc: "UPI, Card, COD available"
    },
    {
      icon: "⭐",
      title: "Best Quality",
      desc: "Top rated dishes and chefs"
    }
  ];

  return (
    <div className="services-page">
      <h1 className="services-title">Our Services 🚀</h1>

      <div className="services-container">
        {services.map((item, index) => (
          <div className="service-card" key={index}>
            <h2>{item.icon}</h2>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
