import { FiStar } from 'react-icons/fi';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
// @ts-ignore
import 'swiper/css';
// @ts-ignore
import 'swiper/css/pagination';
// @ts-ignore
import 'swiper/css/navigation';
import '../styles/Testimonials.css';

const testimonials = [
  { id: 1, name: 'Rajesh Kumar', company: 'TechStart India', text: 'Cloudwapp delivered our app in record time. The quality was exceptional and the team was incredibly responsive throughout the project.', rating: 5 },
  { id: 2, name: 'Priya Sharma', company: 'E-Commerce Solutions', text: 'We were impressed with their technical expertise and professional approach. They understood our requirements perfectly.', rating: 5 },
  { id: 3, name: 'Amit Verma', company: 'Healthcare Platform', text: 'Post-launch support from Cloudwapp has been outstanding. They fixed issues immediately and were always available.', rating: 5 },
  { id: 4, name: 'Neha Singh', company: 'Startup Accelerator', text: 'The team went above and beyond expectations. They not only built a great app but also provided valuable suggestions.', rating: 5 },
  { id: 5, name: 'Vikram Patel', company: 'Fintech Solutions', text: 'Excellent communication and top-notch development skills. They delivered a complex fintech app flawlessly on time.', rating: 5 },
  { id: 6, name: 'Ananya Gupta', company: 'EdTech Startup', text: 'From concept to launch, the Cloudwapp team was a pleasure to work with. Highly recommend for any startup!', rating: 5 },
];

function Testimonials() {
  return (
    <section className="section testimonials-section">
      <div className="container">
        <div className="section-title">
          <h2>What Our Clients Say</h2>
          <p>Real feedback from businesses we've helped grow</p>
        </div>
        <div className="testimonials-slider">
          <Swiper
            modules={[Autoplay, Pagination, Navigation]}
            spaceBetween={24}
            slidesPerView={1}
            loop={true}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            navigation={false}
            breakpoints={{
              640: { slidesPerView: 1 },
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 },
            }}
          >
            {testimonials.map(t => (
              <SwiperSlide key={t.id}>
                <div className="testimonial-card glass">
                  <div className="stars">
                    {[...Array(t.rating)].map((_, i) => (
                      <FiStar key={i} className="star filled" />
                    ))}
                  </div>
                  <p className="testimonial-text">"{t.text}"</p>
                  <div className="testimonial-author">
                    <div className="author-avatar">{t.name.charAt(0)}</div>
                    <div className="author-info">
                      <h4>{t.name}</h4>
                      <p>{t.company}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </section>
  );
}

export default Testimonials;
