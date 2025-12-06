const About = () => {
  return (
    <div className="p-10 text-white">
      <h1 className="text-4xl font-bold mb-6">About Me</h1>

      <img 
        src="/headshot.jpg" 
        alt="Joshua McClain"
        className="rounded-full h-32 w-32 object-cover mb-4"
      />

      <p>Hi! I'm Joshua McClain...</p>
    </div>
  );
};

export default About;
