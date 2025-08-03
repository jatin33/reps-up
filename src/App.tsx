import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="min-h-screen bg-bg-primary text-white p-m">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center py-xl">
          <h1 className="text-h1 font-bold text-primary mb-s">
            RepsUp
          </h1>
          <p className="text-large text-gray-400">
            Your workout tracking companion
          </p>
        </header>

        {/* Design System Test Section */}
        <section className="space-y-xl">
          {/* Colors Demo */}
          <div className="bg-bg-secondary rounded-card p-m shadow-soft">
            <h2 className="text-h2 font-semibold mb-m text-white">
              Color System Test
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-m">
              <div className="text-center">
                <div className="w-16 h-16 bg-primary rounded-lg mx-auto mb-xs"></div>
                <p className="text-small text-gray-400">Primary</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-hover rounded-lg mx-auto mb-xs"></div>
                <p className="text-small text-gray-400">Primary Hover</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-primary-light rounded-lg mx-auto mb-xs"></div>
                <p className="text-small text-gray-400">Primary Light</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-bg-tertiary rounded-lg mx-auto mb-xs"></div>
                <p className="text-small text-gray-400">BG Tertiary</p>
              </div>
            </div>
            
            <div className="grid grid-cols-3 gap-m mt-m">
              <div className="text-center">
                <div className="w-16 h-16 bg-success rounded-lg mx-auto mb-xs"></div>
                <p className="text-small text-gray-400">Success</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-warning rounded-lg mx-auto mb-xs"></div>
                <p className="text-small text-gray-400">Warning</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-error rounded-lg mx-auto mb-xs"></div>
                <p className="text-small text-gray-400">Error</p>
              </div>
            </div>
          </div>

          {/* Buttons Demo */}
          <div className="bg-bg-secondary rounded-card p-m shadow-soft">
            <h2 className="text-h2 font-semibold mb-m text-white">
              Button Components
            </h2>
            <div className="flex flex-wrap gap-m">
              <button 
                className="bg-primary text-bg-primary font-medium px-l py-s rounded-lg hover:bg-primary-hover transition-colors"
                onClick={() => setCount(count + 1)}
              >
                Primary Button ({count})
              </button>
              <button className="border border-primary text-primary font-medium px-l py-s rounded-lg hover:bg-primary hover:text-bg-primary transition-colors">
                Secondary Button
              </button>
              <button className="text-gray-400 font-medium px-l py-s rounded-lg hover:text-white transition-colors">
                Ghost Button
              </button>
            </div>
          </div>

          {/* Typography Demo */}
          <div className="bg-bg-secondary rounded-card p-m shadow-soft">
            <h2 className="text-h2 font-semibold mb-m text-white">
              Typography Scale
            </h2>
            <div className="space-y-s">
              <h1 className="text-h1 font-bold text-white">Heading 1</h1>
              <h2 className="text-h2 font-semibold text-white">Heading 2</h2>
              <h3 className="text-h3 font-medium text-white">Heading 3</h3>
              <p className="text-large text-white">Large text for important content</p>
              <p className="text-medium text-gray-400">Medium text for body content</p>
              <p className="text-small text-gray-600">Small text for captions and labels</p>
            </div>
          </div>

          {/* Form Elements Demo */}
          <div className="bg-bg-secondary rounded-card p-m shadow-soft">
            <h2 className="text-h2 font-semibold mb-m text-white">
              Form Elements
            </h2>
            <div className="space-y-m max-w-md">
              <div>
                <label className="block text-small font-medium text-gray-400 mb-xs">
                  Workout Name
                </label>
                <input 
                  type="text" 
                  placeholder="Enter workout name"
                  className="w-full bg-bg-primary border border-gray-500 text-white rounded-lg px-s py-s outline-none focus:ring-2 focus:ring-primary transition-all"
                />
              </div>
              <div>
                <label className="block text-small font-medium text-gray-400 mb-xs">
                  Notes
                </label>
                <textarea 
                  placeholder="Add workout notes..."
                  className="w-full h-24 bg-bg-primary border border-gray-500 text-white rounded-lg px-s py-s outline-none focus:ring-2 focus:ring-primary transition-all resize-none"
                />
              </div>
            </div>
          </div>

          {/* Spacing Demo */}
          <div className="bg-bg-secondary rounded-card p-m shadow-soft">
            <h2 className="text-h2 font-semibold mb-m text-white">
              Spacing System
            </h2>
            <div className="space-y-s">
              <div className="flex items-center gap-xxs">
                <div className="w-4 h-4 bg-primary"></div>
                <span className="text-small text-gray-400">XXS spacing</span>
              </div>
              <div className="flex items-center gap-xs">
                <div className="w-4 h-4 bg-primary"></div>
                <span className="text-small text-gray-400">XS spacing</span>
              </div>
              <div className="flex items-center gap-s">
                <div className="w-4 h-4 bg-primary"></div>
                <span className="text-small text-gray-400">S spacing</span>
              </div>
              <div className="flex items-center gap-m">
                <div className="w-4 h-4 bg-primary"></div>
                <span className="text-small text-gray-400">M spacing</span>
              </div>
              <div className="flex items-center gap-l">
                <div className="w-4 h-4 bg-primary"></div>
                <span className="text-small text-gray-400">L spacing</span>
              </div>
            </div>
          </div>
        </section>

        {/* Status */}
        <footer className="text-center py-xl">
          <p className="text-success font-medium">
            ✅ Tailwind CSS v4 + Clean Design System Working!
          </p>
          <p className="text-small text-gray-600 mt-s">
            Ready for RepsUp MVP development
          </p>
        </footer>
      </div>
    </div>
  )
}

export default App
