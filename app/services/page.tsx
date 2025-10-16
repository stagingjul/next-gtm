export default function Services() {
  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">Our Services</h1>
      
      <div className="max-w-3xl w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-black/[.03] dark:bg-white/[.03] p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-3">Web Development</h2>
            <p>
              We create modern, responsive websites using the latest technologies.
              Our solutions are fast, accessible, and optimized for search engines.
            </p>
          </div>
          
          <div className="bg-black/[.03] dark:bg-white/[.03] p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-3">Mobile Applications</h2>
            <p>
              Our team builds native and cross-platform mobile applications that 
              deliver exceptional user experiences on all devices.
            </p>
          </div>
          
          <div className="bg-black/[.03] dark:bg-white/[.03] p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-3">UI/UX Design</h2>
            <p>
              We design intuitive user interfaces and seamless user experiences 
              that help your products stand out in the market.
            </p>
          </div>
          
          <div className="bg-black/[.03] dark:bg-white/[.03] p-6 rounded-lg">
            <h2 className="text-xl font-semibold mb-3">Consulting</h2>
            <p>
              Our experts provide strategic consulting to help you make informed 
              decisions about your technology stack and product roadmap.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
