function About() {
  return (
    <div class="bg-[#90D5FF]">
<div className="p-8">
        <img src="images/Jack_front.jpg" className="w-60 rounded-full" />

      <h2 className="text-3xl font-bold">About Me</h2>
      <div className="grid grid-cols-3 gap-6">

    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold">Bio</h3>
      <p className="text-gray-600 mt-2">Hi I am Jack! You may also know me as Tartuffe, Arabic Orson, or just a generally chill guy. As a white man, I am sorry.
 </p>
    </div>
    <div className="bg-white rounded-lg shadow p-6">
      <h3 className="text-xl font-bold">Hobbies</h3>
      <p className="text-gray-600 mt-2">I like the pacific northwest, video games, and writing.
 </p>
    </div>
    </div>
    </div>
      </div>
  )
}

export default About
