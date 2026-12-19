import { useState } from 'react'
import Snow from './components/Snow'
import Hero from './components/Hero'
import Gifts from './components/Gifts'
import Footer from './components/Footer'
import Find from './components/Find'

export default function App() {
	const [numEmojis, setNumEmojis] = useState(0)
	const [onGame, setOnGame] = useState(false)

	return (
		<>
			<Snow />
			<div className='app'>
				<Hero onGame={onGame} setOnGame={setOnGame} />
				<main>
					<Gifts />
					{onGame && (
						<Find
							numEmojis={numEmojis}
							setNumEmojis={setNumEmojis}
							onGame={onGame}
							setOnGame={setOnGame}
						/>
					)}
				</main>
				<Footer />
			</div>
		</>
	)
}
