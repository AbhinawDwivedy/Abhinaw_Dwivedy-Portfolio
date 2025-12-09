import { Navbar, Welcome, Dock, DesktopIcons } from '#components'
import React, { Suspense } from 'react'
import { gsap } from 'gsap'
import { Draggable } from 'gsap/Draggable';
import { Terminal, Safari, Finder, Resume, Txtfile, Contact, Archive, Photos, Imgfile } from '#windows';

gsap.registerPlugin(Draggable);

const App = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <main>
        <Navbar />
        <DesktopIcons />
        <Welcome />
        <Dock />
        <Terminal />
        <Safari />
        <Finder />
        <Resume />
        <Archive />
        <Photos />
        <Imgfile />
        <Contact />
        <Txtfile />
      </main>
    </Suspense>
  )
}

export default App
