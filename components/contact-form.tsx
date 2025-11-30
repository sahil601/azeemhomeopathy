<form
  action="https://formspree.io/f/manvplnw"
  method="POST"
  onSubmit={(e) => {
    // allow real submission + show success message
    setSubmitted(true);
  }}
  className="grid md:grid-cols-2 gap-6"
>

  {/* REQUIRED hidden field for Formspree */}
  <input type="hidden" name="_subject" value="New Consultation Request" />

  {/* Recommended for Formspree formatting */}
  <input type="hidden" name="_format" value="plain" />

  {/* NAME + EMAIL */}
  <div className="grid md:grid-cols-2 gap-6 md:col-span-2">
    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        Full Name
      </label>
      <input 
        type="text"
        name="name"
        required
        className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg"
        placeholder="Your name"
      />
    </div>

    <div>
      <label className="block text-sm font-medium text-foreground mb-2">
        Email
      </label>
      <input 
        type="email"
        name="email"
        required
        className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg"
        placeholder="your@email.com"
      />
    </div>
  </div>

  {/* PHONE */}
  <div className="md:col-span-1">
    <label className="block text-sm font-medium text-foreground mb-2">
      Phone
    </label>
    <input 
      type="tel"
      name="phone"
      required
      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg"
      placeholder="+91 6303619982"
    />
  </div>

  {/* MESSAGE */}
  <div className="md:col-span-1">
    <label className="block text-sm font-medium text-foreground mb-2">
      How Can We Help You?
    </label>
    <textarea
      name="message"
      required
      rows={4}
      className="w-full px-4 py-3 bg-secondary/30 border border-border rounded-lg resize-none"
      placeholder="Tell us about your concerns..."
    />
  </div>

  {/* BUTTON */}
  <div className="pt-4 md:col-span-2">
    <button
      type="submit"
      className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-medium flex items-center justify-center gap-2"
    >
      <Mail className="w-4 h-4" />
      {submitted ? "Sent Successfully!" : "Request Consultation"}
    </button>
  </div>
</form>
