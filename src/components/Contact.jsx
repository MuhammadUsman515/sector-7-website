import { useState } from 'react'
import { CheckCircle2, Mail, MapPin, Phone } from 'lucide-react'
import Reveal from './Reveal'

const EVENT_TYPES = [
  'Corporate Event / Conference',
  'Product Launch',
  'Wedding / Private Celebration',
  'Exhibition / Trade Show',
  'Concert / Festival',
  'Virtual / Hybrid Event',
  'Other',
]

const initialForm = {
  name: '',
  email: '',
  phone: '',
  eventType: EVENT_TYPES[0],
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" className="bg-ink-50/60 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="mx-auto flex w-fit items-center gap-2 text-sm font-semibold uppercase tracking-wider text-brand-600">
            <span className="h-px w-6 bg-brand-500" />
            Get In Touch
            <span className="h-px w-6 bg-brand-500" />
          </span>
          <h2 className="mt-4 text-balance font-display text-3xl font-extrabold text-ink-900 sm:text-4xl lg:text-5xl">
            Tell Us About Your Event
          </h2>
          <p className="mt-4 text-lg text-ink-500">
            Share a few details and a planner will follow up within two
            business days with next steps.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-10 lg:grid-cols-5 lg:gap-16">
          <Reveal className="lg:col-span-2">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink-900">Phone</p>
                  <p className="mt-1 text-sm text-ink-500">+1 (555) 017-2984</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                  <Mail className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink-900">Email</p>
                  <p className="mt-1 text-sm text-ink-500">hello@sector7events.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-600 shadow-sm">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-sm font-bold text-ink-900">Studio</p>
                  <p className="mt-1 text-sm text-ink-500">
                    412 Foundry Street, Suite 700
                    <br />
                    Austin, TX 78701
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border border-ink-100 bg-white p-6">
              <p className="font-display text-sm font-bold text-ink-900">Office Hours</p>
              <div className="mt-3 flex justify-between text-sm text-ink-500">
                <span>Monday – Friday</span>
                <span>9:00 AM – 6:00 PM</span>
              </div>
              <div className="mt-1.5 flex justify-between text-sm text-ink-500">
                <span>Saturday</span>
                <span>By appointment</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-3">
            {submitted ? (
              <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-brand-200 bg-brand-50 p-12 text-center">
                <CheckCircle2 className="h-12 w-12 text-brand-600" />
                <h3 className="mt-4 font-display text-xl font-bold text-ink-900">
                  Thanks, {form.name.split(' ')[0] || 'there'}!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-ink-500">
                  Your enquiry has been received. A Sector 7 planner will reach
                  out at {form.email || 'the email you provided'} within two
                  business days.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm)
                    setSubmitted(false)
                  }}
                  className="mt-6 text-sm font-semibold text-brand-600 hover:underline"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 gap-5 rounded-2xl border border-ink-100 bg-white p-8 sm:grid-cols-2"
              >
                <div className="sm:col-span-1">
                  <label htmlFor="name" className="text-sm font-medium text-ink-700">
                    Full Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Jordan Blake"
                    className="mt-2 w-full rounded-lg border border-ink-200 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="email" className="text-sm font-medium text-ink-700">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="jordan@company.com"
                    className="mt-2 w-full rounded-lg border border-ink-200 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="phone" className="text-sm font-medium text-ink-700">
                    Phone <span className="text-ink-300">(optional)</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+1 (555) 000-0000"
                    className="mt-2 w-full rounded-lg border border-ink-200 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div className="sm:col-span-1">
                  <label htmlFor="eventType" className="text-sm font-medium text-ink-700">
                    Event Type
                  </label>
                  <select
                    id="eventType"
                    name="eventType"
                    value={form.eventType}
                    onChange={handleChange}
                    className="mt-2 w-full rounded-lg border border-ink-200 bg-white px-4 py-2.5 text-sm text-ink-900 outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  >
                    {EVENT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="message" className="text-sm font-medium text-ink-700">
                    Tell us about your event
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Guest count, target date, venue preferences, budget range..."
                    className="mt-2 w-full resize-none rounded-lg border border-ink-200 px-4 py-2.5 text-sm text-ink-900 outline-none placeholder:text-ink-300 focus:border-brand-500 focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-ink-900 px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-brand-700 sm:w-auto"
                  >
                    Send Enquiry
                  </button>
                </div>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
