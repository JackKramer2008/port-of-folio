import { useState } from 'react'

function Home() {
    const [clicks, setClicks] = useState(0)
  return (
    <div class="bg-[#90D5FF]">
<div className="p-8">
      <div class="flex items-center">
  <img src="images/Jack_left.jpg" className="w-60 rounded-full" />
  <img src="images/Jack_front.jpg" className="w-60 rounded-full" />
	<img src="images/Jack_right.jpg" className="w-60 rounded-full" /></div>
      <h1 className="text-5xl font-bold">Jack Kramer</h1>
        <button onClick={() => setClicks(clicks +1)}>
        Clicked (clicks) times
        </button>
      <p className="text-xl">
        Welcome to the Port of Folio! Established 2026 by Jack Kramer and sponsored by the Kramer family fortune.
        <br></br>Please keep hands and feet inside the ride at all times. Thanks!</p>
        <bg>I have never been to jail.</bg>
    </div>
    </div>

  )
}

export default Home

