import React from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="min-h-screen bg-gradient-to-b from-white to-gray-100 flex flex-col items-center justify-center py-20 px-6">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          Get in Touch with <span className="text-blue-600">NxtRole.AI</span>
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Have questions or feedback? We’d love to hear from you. Let’s build your future together!
        </p>
      </div>

      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 max-w-6xl w-full">
        <div className="bg-white shadow-xl border border-gray-200 rounded-2xl p-10 flex flex-col gap-8 w-full lg:w-1/3 hover:shadow-2xl transition-all duration-500">
          <div className="flex items-center gap-4">
            <div className="bg-blue-100 text-blue-600 p-4 rounded-full">
              <Mail size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Email Us</h3>
              <p className="text-gray-600 text-sm">support@nxtrole.ai</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-blue-100 text-blue-600 p-4 rounded-full">
              <Phone size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Call Us</h3>
              <p className="text-gray-600 text-sm">+91 98765 43210</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-blue-100 text-blue-600 p-4 rounded-full">
              <MapPin size={28} />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900">Visit Us</h3>
              <p className="text-gray-600 text-sm">
                123 Tech Street, Bengaluru, India
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-10 w-full lg:w-2/3 hover:shadow-2xl transition-all duration-500">
          <h2 className="text-2xl font-semibold text-gray-900 mb-8 text-center">
            Send Us a Message
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <input
              type="text"
              placeholder="Full Name"
              className="col-span-1 md:col-span-1 border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <input
              type="email"
              placeholder="Email Address"
              className="col-span-1 md:col-span-1 border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <input
              type="text"
              placeholder="Subject"
              className="col-span-1 md:col-span-2 border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            />
            <textarea
              placeholder="Your Message..."
              rows="5"
              className="col-span-1 md:col-span-2 border border-gray-300 rounded-xl p-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
            ></textarea>

            <button
              type="button"
              className="col-span-1 md:col-span-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white font-semibold py-3 px-8 rounded-xl hover:scale-105 transition-all flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
