function App() {
  return (
    <div className="container-custom section-padding">
      <div className="card-custom p-6">
        <h1 className="text-3xl font-bold text-heading">
          Cold Drink Delivery System
        </h1>

        <p className="text-muted mt-2">
          Design system is working successfully.
        </p>

        <div className="flex gap-4 mt-6">
          <button className="btn-primary">Primary Button</button>
          <button className="btn-secondary">Secondary Button</button>
        </div>

        <div className="mt-6">
          <input
            type="text"
            placeholder="Search products..."
            className="input-custom"
          />
        </div>
      </div>
    </div>
  )
}

export default App