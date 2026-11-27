export default function ContactPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] py-16 px-6 max-w-4xl mx-auto">
      <h1 className="text-4xl font-bold text-center mb-4 text-[#0D5C75]">Contact Our Team</h1>
      <p className="text-center text-slate-600 mb-12">
        Have questions about booking care for a loved one? Reach out to our 24/7 operations desk.
      </p>

      <div className="grid md:grid-cols-2 gap-8 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
        <div>
          <h3 className="text-xl font-bold mb-4">Get in Touch</h3>
          <p className="text-slate-600 mb-2"><strong>Email:</strong> support@ambucare.co.ke</p>
          <p className="text-slate-600 mb-2"><strong>Phone (Kenya):</strong> +254 (0) 700 000000</p>
          <p className="text-slate-600 mb-6"><strong>WhatsApp Support:</strong> Available 24/7 for Diaspora Sponsors</p>

          <h3 className="text-xl font-bold mb-4">Visit Us</h3>
          <address className="not-italic text-slate-600 space-y-1 mb-6">
            <p>Caxtone House</p>
            <p>Kenyatta Avenue</p>
            <p>P.O. Box 79819 00200</p>
            <p>
              <strong>Tel:</strong>{" "}
              <a href="tel:+254103355005" className="text-[#0D5C75] hover:underline">
                254103355005
              </a>
            </p>
          </address>

          <div className="bg-[#0F766E]/10 p-4 rounded-lg text-[#0F766E] text-sm">
            💡 <strong>Diaspora Tip:</strong> Use WhatsApp for instant response during North American and European business hours.
          </div>
        </div>

        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">Your Name</label>
            <input type="text" className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="John Doe" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Email Address</label>
            <input type="email" className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="john@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium mb-1">Message</label>
            <textarea className="w-full border rounded-lg px-3 py-2 text-sm" rows={4} placeholder="How can we help your family?"></textarea>
          </div>
          <button type="submit" className="w-full bg-[#F59E0B] font-bold py-2 rounded-lg hover:bg-amber-500 transition">
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}