export default function About() {
  return (
    <div className="flex flex-col items-center">
      <h1 className="text-3xl font-bold mb-6">About Us</h1>
      
      <div className="max-w-2xl">
        <p className="mb-4">
          We are a fictional company created for this demo application. Our mission is to showcase 
          how to build simple, effective websites using Next.js.
        </p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Our History</h2>
        <p className="mb-4">
          Founded in 2025, our company has been at the forefront of web development innovation.
          We specialize in creating clean, user-friendly interfaces that deliver exceptional 
          user experiences.
        </p>
        
        <h2 className="text-xl font-semibold mt-6 mb-3">Our Team</h2>
        <p>
          Our team consists of passionate developers, designers, and product managers who are 
          dedicated to building the best web applications possible. We believe in collaboration, 
          continuous learning, and delivering value to our users.
        </p>
      </div>
    </div>
  );
}
