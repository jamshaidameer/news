'use client'
import React, { useState } from 'react'

const Page: React.FC = () => {
  const [section, setSection] = useState<'home' | 'about' | 'projects' | 'contact'>('home')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSent(true)
    setName('')
    setEmail('')
    setMessage('')
  }

  const renderSection = () => {
    switch (section) {
      case 'home':
        return (
          <section className="text-center mt-16">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">🚀 Social Media Clone</h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              A modern, responsive demo built with <span className="font-semibold">Next.js 15</span>, 
              <span className="font-semibold"> TypeScript</span> and 
              <span className="font-semibold"> Tailwind CSS</span>.  
              Navigate through Home, About, Projects, and Contact all in one page.
            </p>
          </section>
        )
      case 'about':
        return (
          <section className="max-w-3xl mx-auto text-center mt-16">
            <h2 className="text-3xl font-semibold text-gray-900 mb-3">About</h2>
            <p className="text-gray-600 text-lg">
              This is a professional social media clone template showcasing reusable components, 
              responsive layout, and modern design practices with Tailwind and Next.js.
            </p>
          </section>
        )
      case 'projects':
        return (
          <section className="mt-16">
            <h2 className="text-3xl font-semibold text-center text-gray-900 mb-8">Our Projects</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
              {Array.from({ length: 10 }).map((_, i) => (
                <div key={i} className="p-6 rounded-2xl shadow-lg border bg-white hover:shadow-xl transition">
                  <h3 className="text-lg font-semibold text-gray-800">Project {i + 1}</h3>
                  <p className="text-gray-600 text-sm mt-2">
                    Short description about project {i + 1}.
                  </p>
                </div>
              ))}
            </div>
          </section>
        )
      case 'contact':
        return (
          <section className="max-w-lg mx-auto mt-16 p-6 bg-white rounded-2xl shadow-lg border">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4 text-center">Contact Us</h2>
            {sent && <div className="text-green-600 mb-4">✅ Message sent successfully!</div>}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium">Name</label>
                <input
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="mt-1 w-full rounded-lg border-gray-300 shadow-sm p-2 focus:ring focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-lg border-gray-300 shadow-sm p-2 focus:ring focus:ring-blue-400"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Message</label>
                <textarea
                  value={message}
                  onChange={e => setMessage(e.target.value)}
                  className="mt-1 w-full rounded-lg border-gray-300 shadow-sm p-2 focus:ring focus:ring-blue-400"
                  rows={4}
                  required
                />
              </div>
              <button
                type="submit"
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
              >
                Send Message
              </button>
            </form>
          </section>
        )
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-30 shadow-sm">
        <div className="max-w-6xl mx-auto flex justify-between items-center py-4 px-6">
          <div className="font-bold text-xl text-blue-600">SocialClone</div>
          <nav className="flex gap-6 text-gray-700 font-medium">
            <button onClick={() => setSection('home')} className="hover:text-blue-600">Home</button>
            <button onClick={() => setSection('about')} className="hover:text-blue-600">About</button>
            <button onClick={() => setSection('contact')} className="hover:text-blue-600">Contact</button>
          </nav>
        </div>
      </header>

      {/* Main Section */}
      <main className="flex-grow px-4">{renderSection()}</main>

      {/* Footer */}
      <footer className="bg-white border-t py-6 mt-10 shadow-inner">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center text-gray-600 px-6">
          <div>© {new Date().getFullYear()} SocialClone. All rights reserved.</div>
          <div className="flex gap-6 mt-3 md:mt-0">
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600">Terms of Service</a>
            <a href="#" className="hover:text-blue-600">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Page
