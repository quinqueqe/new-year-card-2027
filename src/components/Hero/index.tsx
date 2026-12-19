import { Dispatch, SetStateAction } from 'react'
import Countdown from '../Countdown'
import './Hero.scss'

type Props = {
	onGame: boolean
	setOnGame: Dispatch<SetStateAction<boolean>>
}

export default function Hero({ onGame, setOnGame }: Props) {
	return (
		<section className={`hero ${onGame ? 'hero--warm' : ''}`}>
			<div className='hero__container container'>
				<span className='hero__badge'>2027 уже близко</span>
				<h1 className='hero__title'>
					С Новым <span className='hero__accent'>2027</span> годом!
				</h1>
				<p className='hero__subtitle'>
					Открытка-поздравление. Жми кнопки, зажигай огни и открывай подарки.
				</p>

				<Countdown />

				<button
					className='hero__toggle'
					onClick={() => {
						setOnGame(v => !v)
					}}
				>
					{onGame ? 'Закончить игру' : 'Начать игру'}
				</button>
			</div>
		</section>
	)
}
