import { useEffect, useState } from 'react'
import { Dispatch, SetStateAction } from 'react'
import './find.scss'

type Props = {
	numEmojis: number
	setNumEmojis: Dispatch<SetStateAction<number>>
	onGame: boolean
	setOnGame: Dispatch<SetStateAction<boolean>>
}

type Point = {
	top: number
	left: number
}

const baseEmojis = [
	'🎁', '💥', '🎄', '🎊', '🎉', '❄️', '⛄', '🔔', '🍰', '🧣',
	'🎅', '🤶', '🦌', '🌟', '✨', '🎈', '🎀', '🍭', '🍪', '🥛',
]

function shuffle<T>(arr: T[]): T[] {
	const copy = [...arr]
	for (let i = copy.length - 1; i > 0; i--) {
		const j = Math.floor(Math.random() * (i + 1))
		;[copy[i], copy[j]] = [copy[j], copy[i]]
	}
	return copy
}

function randomPoints(count: number): Point[] {
	const points: Point[] = []
	let tries = 0

	while (points.length < count && tries < 2000) {
		tries++
		const top = Math.random() * 88 + 4
		const left = Math.random() * 92 + 4

		const tooClose = points.some(p => {
			const dt = p.top - top
			const dl = p.left - left
			return Math.sqrt(dt * dt + dl * dl) < 8
		})

		if (!tooClose) points.push({ top, left })
	}

	while (points.length < count) {
		points.push({
			top: Math.random() * 88 + 4,
			left: Math.random() * 92 + 4,
		})
	}

	return points
}

export default function Find({
	numEmojis,
	setNumEmojis,
	onGame,
	setOnGame,
}: Props) {
	const [found, setFound] = useState<number[]>([])
	const [emojis, setEmojis] = useState<string[]>(baseEmojis)
	const [points, setPoints] = useState<Point[]>([])

	useEffect(() => {
		if (onGame) {
			setFound([])
			setNumEmojis(0)
			setEmojis(shuffle(baseEmojis))
			setPoints(randomPoints(baseEmojis.length))
		}
	}, [onGame, setNumEmojis])

	useEffect(() => {
		if (numEmojis === 20) {
			alert('Поздравляю, ты выиграл собрав все 20 пасхалок')
			setOnGame(false)
			setNumEmojis(0)
		}
	}, [numEmojis, setOnGame, setNumEmojis])

	if (!onGame || points.length === 0) return null

	return (
		<div className='find'>
			{emojis.map((emoji, i) => {
				if (found.includes(i)) return null
				const p = points[i]
				const dur = i % 3 === 0 ? 0.9 : i % 3 === 1 ? 0.4 : 0.25

				return (
					<button
						key={`${emoji}-${i}`}
						onClick={() => {
							setFound(prev => [...prev, i])
							setNumEmojis(prev => prev + 1)
						}}
						className='find-span'
						style={{
							top: `${p.top}%`,
							left: `${p.left}%`,
							animationDelay: `${(i % 10) * 0.05}s`,
							animationDuration: `${dur}s`,
						}}
					>
						{emoji}
					</button>
				)
			})}
		</div>
	)
}