import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import Heading3D from './Heading3D'

export default function Contact() {
  const [status, setStatus] = useState('')
  useEffect(() => {
    if (location.hash === '#talk') document.getElementById('talk').scrollIntoView()
  }, [])
  async function send(e) {
    e.preventDefault()
    const form = e.currentTarget
    const data = new FormData(form)
    const env = import.meta.env
    setStatus('Sending…')
    try {
      await emailjs.send(
        env.VITE_EMAILJS_SERVICE_ID,
        env.VITE_EMAILJS_TEMPLATE_ID,
        {
          from_name: data.get('from_name'),
          from_email: data.get('reply_to'),
          to_name: 'mantapusmarketing',
          to_email: 'theportraitstone@gmail.com',
          message: data.get('message'),
        },
        { publicKey: env.VITE_EMAILJS_PUBLIC_KEY },
      )
      form.reset()
      setStatus('Message sent.')
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('Your message was not sent. Please try again later.')
    }
  }
  return (
    <section id="talk" className="py-12 max-w-xl">
      <Heading3D id="talk-title" text="Set up a time to talk" />
      <p className="mb-5">I would love to help you use these tactics and avoid the problems I faced.</p>
      <form onSubmit={send} className="space-y-4">
        <label className="block">Name<input name="from_name" required className="field" /></label>
        <label className="block">Email<input name="reply_to" type="email" required className="field" /></label>
        <label className="block">Good times to talk<textarea name="message" rows="4" required className="field" /></label>
        <button className="btn" disabled={status === 'Sending…'}>Send message</button>
        <p role="status">{status}</p>
      </form>
    </section>
  )
}
