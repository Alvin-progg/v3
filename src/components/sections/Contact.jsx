import React from 'react';

const Contact = () => (
  <section id="contact" className="mb-24  ">
    <h3 className="text-3xl font-bold text-slate-200 mb-8 relative">
      Get In Touch
      <span className="absolute -bottom-3 left-0 w-12 h-0.5 bg-teal-300" />
    </h3>
    <div className="space-y-6 text-slate-400">
      <p>I'm always interested in hearing about new opportunities...</p>
      <a href="mailto:albinoaloya@gmail.com" className="inline-block mt-6 px-8 py-3 border border-teal-300 text-teal-300 rounded hover:bg-teal-300/10 transition-colors duration-300">
        Say Hello
      </a>
    </div>
  </section>
);

export default Contact;
