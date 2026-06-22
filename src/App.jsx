import { useContext, useState } from 'react'
import { createContext } from 'react'

import './App.css'
import { ThemeProvider,ThemeContext } from './components/toggleTheme'
import ThemeSwitcher from './components/themeButton'


function App() {
  return (
    <div >
    <ThemeProvider>
      <ThemeSwitcher/>
    </ThemeProvider>
    </div>
  )
}

export default App
