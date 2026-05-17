import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function LanguageLanding() {
  const languageName = "C#";
  const slogan = "C#: Пиши меньше, создавай больше.";
  const shortDescription = "C# используют везде: от создания оконных приложений до бэкэнда сайтов.";
  const fw = [ 'C# - кроссплатформенный', 'большой спрос на рынке', 'C# легко можно начать изучать'];
  const wu = ['Разработка игр', 'Web-разработка', 'Разработка оконных приложений'];

  return (
    <main className="landing-page">
      <div className="hero">
        <p className="eyebrow">Язык программирования</p>
        <h1>{languageName}</h1>
        <p className="slogan">{slogan}</p>
        <p className="description">{shortDescription}</p>
        <button className="hero-button">Хочу изучать {languageName}</button>
      </div>
      <div className='for-what'>
        <p>Причины изучать {languageName}:</p>
        <ol>
          <li>{fw[0]}</li>
          <li>{fw[1]}</li>
          <li>{fw[2]}</li>
        </ol>
      </div>
      <div className='WhereUsed'>
        <p>Сферы где {languageName} используют:</p>
        <ol>
          <li>{wu[0]}</li>
          <li>{wu[1]}</li>
          <li>{wu[2]}</li>
        </ol>
      </div>
      <div className='example'>
        <p>Пример кода:</p>
        <p>int a = 5;</p>
        <p>int b = 3;</p> 
        <p>int sum = a + b;</p>
        <p>Console.WriteLine("Привет, мир!");</p>
        <p>Console.WriteLine(sum);</p>
      </div>
    </main>
  )
}

function App() {
  return (
    <LanguageLanding></LanguageLanding>
  )
}

export default App