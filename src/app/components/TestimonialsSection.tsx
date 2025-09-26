import Avatar from "./Avatar";

const testimonials = [
  {
    text: "Cold outreach was exhausting and inefficient. With Scoutleadz, I now spend my time talking to prospects who are genuinely interested in what I offer. This platform saves me time and effort, and my leads are more qualified than ever.",
    name: "Dashrath Singh",
    title: "CEO, ManagePlus",
    avatarSrc: "/assets/avatar1.png",
    initial: "D",
    bgColor: "%234285F4",
    textColor: "white",
    cardBg: "bg-blue-500",
    textClass: "text-white",
  },
  {
    text: "LinkedIn ads were costly and our outreach efforts had less than 1% conversion rate. Scoutleadz is a game changer—it significantly reduced our lead acquisition costs and saved us a lot of time. Highly recommend this platform.",
    name: "Pratik Shah",
    title: "Founder, Neocfo",
    avatarSrc: "/assets/avatar2.png",
    initial: "P",
    bgColor: "%23E6F0FF",
    textColor: "%234285F4",
    cardBg: "bg-blue-50",
    textClass: "text-gray-700",
  },
  {
    text: "Scoutleadz not only helped me expand my B2B network but also matched me with businesses actively looking for my solution.",
    name: "Chinmaya Mishra",
    title: "Founder and CEO, DSeT Consulting Pvt LTD",
    avatarSrc: "/assets/avatar3.png",
    initial: "C",
    bgColor: "%23E6F0FF",
    textColor: "%234285F4",
    cardBg: "bg-blue-50",
    textClass: "text-gray-700",
  },
  {
    text: "Finding trusted vendors used to take weeks and posting on platforms like LinkedIn meant endless spammy messages. Scoutleadz is a game changer- I now connect only with vendors who meet my requirement and when I'm interested.",
    name: "Jaimin Basrani",
    title: "Co-Founder, Backspaced",
    avatarSrc: "/assets/avatar4.png",
    initial: "J",
    bgColor: "%234285F4",
    textColor: "white",
    cardBg: "bg-blue-500",
    textClass: "text-white",
  },
  {
    text: "Scoutleadz has streamlined our vendor selection process, making it more efficient and effective.",
    name: "Dhanyal Radhe Gopi",
    title: "Partner, 100 Circles",
    avatarSrc: "/assets/avatar5.png",
    initial: "D",
    bgColor: "%23E6F0FF",
    textColor: "%234285F4",
    cardBg: "bg-blue-50",
    textClass: "text-gray-700",
  },
];

export default function TestimonialsSection() {
  return (
    <section id="testimonials">
      <div className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Left side - Heading and description */}
            <div className="w-full lg:w-1/3">
              <div className="bg-white p-6 rounded-xl">
                <div className="inline-block bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-sm font-medium mb-4">
                  Testimonial
                </div>
                <h2 className="text-4xl md:text-5xl font-semibold mb-4">
                  <span className="text-blue-500">For you,</span><br />
                  <span className="text-[#1e293b]">by you</span>
                </h2>
                <p className="text-gray-700 mb-6">
                  Hear how businesses have found value in our collective network.
                </p>
                <button className="px-6 py-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 font-medium">
                  Register for free
                </button>
              </div>
            </div>

            {/* Right side - Testimonial cards */}
            <div className="w-full lg:w-2/3 grid grid-cols-1 md:grid-cols-2 gap-6">
              {testimonials.map((testimonial, index) => (
                <div key={index} className={`${testimonial.cardBg} p-6 rounded-xl ${testimonial.textClass}`}>
                  <p className="mb-6">{testimonial.text}</p>
                  <div className="flex items-center">
                    <div className="w-12 h-12 bg-blue-100 rounded-full mr-4 overflow-hidden flex items-center justify-center">
                      <Avatar 
                        src={testimonial.avatarSrc} 
                        alt={testimonial.name} 
                        initial={testimonial.initial}
                        bgColor={testimonial.bgColor}
                        textColor={testimonial.textColor}
                      />
                    </div>
                    <div>
                      <p className="font-semibold">{testimonial.name}</p>
                      <p className="text-sm">{testimonial.title}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
} 