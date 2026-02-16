
/* fixed: Sticks the element to the screen so it doesn't move when you scroll */
/* flex: Enables flexbox to align child elements (buttons) in a row */
/* flex-wrap: Allows items to wrap to a new line if the screen is too narrow */
/* justify-center: Centers the children horizontally within the container */
/* bottom-12: Pushes the element 48px up from the bottom edge of the screen */
/* inset-x-0: Stretches the container from the left edge to the right edge (Left: 0, Right: 0) */
/* px-2: Adds 8px of padding on the left and right to prevent touching screen edges */
import { useState } from 'react'

function App() {
  const [color, setColor] = useState('olive')

  /* Reusable function to generate buttons */
  const getColorButton = (btnColor) => (
    <button
      key={btnColor} /* Unique key for React */
      onClick={() => setColor(btnColor)} /* Prevents immediate execution */
      className="outline-none px-4 py-1 rounded-full text-white shadow-lg text-black"
      style={{ backgroundColor: btnColor, color:'black'}}
    >
      {btnColor.charAt(0).toUpperCase() + btnColor.slice(1)}
    </button>
  )

  return (
    <div className="w-full h-screen duration-1000" style={{ backgroundColor: color }}>
      <div className="fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2">
        <div className="flex flex-wrap justify-center gap-3 shadow-lg bg-white px-3 py-2 rounded-3xl "  style={{backgroundColor:'black'}}>
          
          {/* Call the function for each color you want */}
          {getColorButton('red')}
          {getColorButton('green')}
          {getColorButton('blue')}
          {getColorButton('magenta')}
          {getColorButton('purple')}
          {getColorButton('cyan')}
          {getColorButton('lavender')}
          
        </div>
      </div>
    </div>
  )
}

export default App