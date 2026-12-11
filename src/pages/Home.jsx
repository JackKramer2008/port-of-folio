import { useState } from 'react'

function Home() {
    const [clicks, setClicks] = useState(0)
  return (
    <div className="p-8">
	<img src="/images/me.jpg" className="w-40 rounded-full" />
      <h1 className="text-5xl font-bold">Your Name</h1>
        <button onClick={() => setClicks(clicks +1)}>
        Clicked (clicks) times
        </button>
      <p className="text-xl">One sentence about you.</p>
    </div>
  )
}

export default Home

