'use client'

import { Music, Globe, TrendingUp, Shield, Zap, Users, ChevronRight, Play, Check } from 'lucide-react'
import { useState } from 'react'

export default function Home() {
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  const features = [
    {
      icon: Globe,
      title: 'Global Distribution',
      description: 'Distribute to 150+ streaming platforms including Spotify, Apple Music, Amazon Music, and more'
    },
    {
      icon: TrendingUp,
      title: 'Analytics Dashboard',
      description: 'Track your streams, earnings, and audience demographics in real-time'
    },
    {
      icon: Shield,
      title: 'Rights Protection',
      description: 'Keep 100% of your rights and royalties with complete ownership control'
    },
    {
      icon: Zap,
      title: 'Fast Delivery',
      description: 'Your music goes live on all platforms within 24-48 hours'
    },
    {
      icon: Users,
      title: 'Artist Support',
      description: '24/7 dedicated support team to help you succeed'
    },
    {
      icon: Music,
      title: 'Professional Quality',
      description: 'Industry-standard delivery with ISRC codes and metadata management'
    }
  ]

  const platforms = [
    'Spotify', 'Apple Music', 'Amazon Music', 'YouTube Music', 'Tidal', 'Deezer',
    'Pandora', 'SoundCloud', 'Instagram', 'TikTok', 'Beatport', 'Napster'
  ]

  const plans = [
    {
      name: 'Starter',
      price: '19',
      period: 'single',
      features: [
        'Distribute 1 single',
        'All major platforms',
        'Keep 100% royalties',
        'Basic analytics',
        'ISRC codes included',
        'Email support'
      ]
    },
    {
      name: 'Artist',
      price: '49',
      period: 'year',
      popular: true,
      features: [
        'Unlimited releases',
        'All 150+ platforms',
        'Keep 100% royalties',
        'Advanced analytics',
        'ISRC & UPC codes',
        'Priority support',
        'Pre-save campaigns',
        'Spotify for Artists verified'
      ]
    },
    {
      name: 'Label',
      price: '199',
      period: 'year',
      features: [
        'Everything in Artist',
        'Multiple artists',
        'Label analytics',
        'Dedicated manager',
        'Custom release strategy',
        'Marketing tools',
        'YouTube Content ID',
        'White-label options'
      ]
    }
  ]

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-slate-900/90 backdrop-blur-sm z-50 border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2">
              <Music className="h-8 w-8 text-purple-500" />
              <span className="text-2xl font-bold gradient-text">MusicFlow</span>
            </div>
            <div className="hidden md:flex space-x-8">
              <a href="#features" className="text-slate-300 hover:text-white transition">Features</a>
              <a href="#platforms" className="text-slate-300 hover:text-white transition">Platforms</a>
              <a href="#pricing" className="text-slate-300 hover:text-white transition">Pricing</a>
              <a href="#contact" className="text-slate-300 hover:text-white transition">Contact</a>
            </div>
            <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-6 py-2 rounded-full hover:from-purple-700 hover:to-indigo-700 transition">
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            Distribute Your Music
            <br />
            <span className="gradient-text">To The World</span>
          </h1>
          <p className="text-xl text-slate-300 mb-8 max-w-2xl mx-auto">
            Professional music distribution to 150+ streaming platforms. Keep 100% of your rights and royalties.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-8 py-4 rounded-full text-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition flex items-center justify-center space-x-2">
              <span>Start Distributing</span>
              <ChevronRight className="h-5 w-5" />
            </button>
            <button className="bg-slate-800 text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-slate-700 transition flex items-center justify-center space-x-2">
              <Play className="h-5 w-5" />
              <span>Watch Demo</span>
            </button>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-8 text-slate-300">
            <div className="text-center">
              <div className="text-4xl font-bold text-white">150+</div>
              <div className="text-sm">Platforms</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white">50K+</div>
              <div className="text-sm">Artists</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-white">100%</div>
              <div className="text-sm">Your Rights</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Everything You Need To Succeed
          </h2>
          <p className="text-slate-300 text-center mb-12 max-w-2xl mx-auto">
            Professional tools and services to help you grow your music career
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 hover:bg-slate-800/70 transition border border-slate-700">
                <feature.icon className="h-12 w-12 text-purple-500 mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-slate-400">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Platforms Section */}
      <section id="platforms" className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Available On All Major Platforms
          </h2>
          <p className="text-slate-300 text-center mb-12 max-w-2xl mx-auto">
            Your music will be available on every platform that matters
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {platforms.map((platform, index) => (
              <div key={index} className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-6 text-center hover:bg-slate-800/70 transition border border-slate-700">
                <div className="text-white font-semibold">{platform}</div>
              </div>
            ))}
            <div className="bg-gradient-to-br from-purple-600/20 to-indigo-600/20 backdrop-blur-sm rounded-xl p-6 text-center border border-purple-500/30 flex items-center justify-center">
              <div className="text-purple-300 font-semibold">+138 More</div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-20 px-4 bg-slate-900/50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-white text-center mb-4">
            Simple, Transparent Pricing
          </h2>
          <p className="text-slate-300 text-center mb-12 max-w-2xl mx-auto">
            Choose the plan that fits your needs. No hidden fees.
          </p>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {plans.map((plan, index) => (
              <div
                key={index}
                className={`rounded-2xl p-8 ${
                  plan.popular
                    ? 'bg-gradient-to-b from-purple-600/20 to-indigo-600/20 border-2 border-purple-500 relative'
                    : 'bg-slate-800/50 border border-slate-700'
                } hover:scale-105 transition-transform`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="mb-6">
                  <span className="text-5xl font-bold text-white">${plan.price}</span>
                  <span className="text-slate-400">/{plan.period}</span>
                </div>
                <ul className="space-y-4 mb-8">
                  {plan.features.map((feature, idx) => (
                    <li key={idx} className="flex items-start space-x-3">
                      <Check className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5" />
                      <span className="text-slate-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => setSelectedPlan(plan.name)}
                  className={`w-full py-3 rounded-full font-semibold transition ${
                    plan.popular
                      ? 'bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:from-purple-700 hover:to-indigo-700'
                      : 'bg-slate-700 text-white hover:bg-slate-600'
                  }`}
                >
                  {selectedPlan === plan.name ? 'Selected' : 'Choose Plan'}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-purple-600/20 to-indigo-600/20 rounded-3xl p-12 border border-purple-500/30">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Ready To Share Your Music?
          </h2>
          <p className="text-xl text-slate-300 mb-8">
            Join thousands of artists already distributing their music worldwide
          </p>
          <button className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white px-12 py-4 rounded-full text-lg font-semibold hover:from-purple-700 hover:to-indigo-700 transition">
            Get Started Now
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-slate-900/90 border-t border-slate-800 py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Music className="h-6 w-6 text-purple-500" />
                <span className="text-xl font-bold gradient-text">MusicFlow</span>
              </div>
              <p className="text-slate-400">Professional music distribution for independent artists.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Features</a></li>
                <li><a href="#" className="hover:text-white transition">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition">Platforms</a></li>
                <li><a href="#" className="hover:text-white transition">FAQ</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">About</a></li>
                <li><a href="#" className="hover:text-white transition">Blog</a></li>
                <li><a href="#" className="hover:text-white transition">Careers</a></li>
                <li><a href="#" className="hover:text-white transition">Contact</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition">Privacy</a></li>
                <li><a href="#" className="hover:text-white transition">Terms</a></li>
                <li><a href="#" className="hover:text-white transition">License</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 pt-8 text-center text-slate-400">
            <p>&copy; 2025 MusicFlow. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </main>
  )
}
