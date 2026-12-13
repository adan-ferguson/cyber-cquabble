import { type Application } from 'pixi.js'
import Game, { type Bonuses } from '#lib/scripts/game/game.ts'
import { CoolEvents } from '#lib/scripts/utils/coolEvents.ts'
import { getInputState } from '#lib/scripts/game/player/inputManager.ts'
import { MainContainer } from '#lib/scripts/pixi/mainContainer.ts'
import type { VfxAnimation } from '#lib/scripts/pixi/vfx/vfxAnimation.ts'
import { OverlayTextController } from '#lib/scripts/sv/overlayTextController.svelte.ts'
import Cutscene from '#lib/scripts/cutscenes/cutscene.ts'
import { MusicPlayer } from '#lib/scripts/audio/musicPlayer.ts'
import { GameOverController } from '#lib/scripts/gameOverController.ts'
import { type CutsceneId, CutsceneRegistry } from '#lib/scripts/cutscenes/cutsceneRegistry.ts'
import { Telemetry } from '#lib/scripts/telemetry.ts'

export type PreWavePhase = {
	kind: 'prewave'
	wave: number
}

export type WavePhase = {
	kind: 'wave'
}

export type PostWavePhase = {
	kind: 'postwave'
	wave: number
	bonuses: Bonuses
}

export type GameOverPhase = {
	kind: 'gameover'
	game: Game
	gameOverController: GameOverController
}

export type TitlePhase = {
	kind: 'title'
}

export type VictoryPhase = {
	kind: 'victory'
	game: Game
}

export type CutscenePhase = {
	kind: 'cutscene'
	cutscene: Cutscene
}

export type ScreenPhase =
	| PreWavePhase
	| WavePhase
	| PostWavePhase
	| GameOverPhase
	| TitlePhase
	| CutscenePhase
	| VictoryPhase

export type GameTestProps =
	| {
			kind: 'wave'
			wave: number
	  }
	| {
			kind: 'cutscene'
			cutscene: CutsceneId
	  }

const SINGLE_LEVEL_TEST_MODE = true
const ATTRACT_MODE_START_TIME = 12
const TITLE_INPUT_DELAY = 0.75
const ATTRACT_MODE_WAVE = 4

export class GameController {
	public game: Game | undefined
	public updated = CoolEvents.createHandler()
	public phaseChanged = CoolEvents.createHandler()
	public cutsceneStarted = CoolEvents.createHandler<(cutscene: Cutscene) => void>()
	public phase: ScreenPhase = { kind: 'title' }
	public overlayTextController = new OverlayTextController()
	private waveCleared = false
	private mainContainer: MainContainer
	#cutscene: Cutscene | undefined
	#attractModeTime = 0
	#titleTime = 0
	#buttonState: 'down' | 'up' | 'justPressed' = 'up'
	static setup(app: Application, testProps?: GameTestProps) {
		return new GameController(app, testProps)
	}
	constructor(
		private app: Application,
		private testProps?: GameTestProps,
	) {
		this.mainContainer = new MainContainer(this)
		app.stage.addChild(this.mainContainer)
		this.setupTicker(app)
		if (testProps?.kind === 'wave') {
			this.startGame(testProps.wave)
		} else if (testProps?.kind === 'cutscene') {
			this.#initGame(1)
			this.#showCutsceneForever(testProps.cutscene)
		}
	}
	#updateButtonDown() {
		const state = getInputState()
		const anyDown =
			state.button1 || state.button2 || state.moveX !== 0 || state.moveY !== 0 || state.pause
		if (anyDown) {
			if (this.#buttonState === 'up') {
				this.#buttonState = 'justPressed'
			} else {
				this.#buttonState = 'down'
			}
		} else {
			this.#buttonState = 'up'
		}
	}
	get isTestMode() {
		return this.testProps !== undefined
	}
	private setupTicker(app: Application) {
		app.ticker.add((ticker) => {
			this.#updateButtonDown()
			const delta = ticker.deltaMS / 1000
			const { game } = this
			if (!game) {
				if (this.phase.kind === 'title') {
					this.#titleTime += delta
					this.#attractModeTime += delta
					if (this.#titleTime >= TITLE_INPUT_DELAY && this.#buttonState === 'justPressed') {
						this.startGame()
					}
					if (this.#attractModeTime > ATTRACT_MODE_START_TIME) {
						this.#startAttractMode()
					}
				}
			} else {
				if (game.isAttractMode) {
					if (this.#buttonState === 'justPressed') {
						this.endGame()
						return
					}
				}
				this.#attractModeTime = 0
				game.update(delta)
				if (game.paused) {
					return
				}
				this.overlayTextController.update(delta)
				this.mainContainer.update(delta)
				this.updated.emit(delta)
				this.#cutscene?.update(delta)
			}
		})
	}
	startGame(wave: number = 1) {
		this.#initGame(wave)
		MusicPlayer.unmute()
		this.preWave()
		Telemetry.gameStarted()
	}
	endGame() {
		this.game?.endLevel()
		this.game = undefined
		this.#cutscene = undefined
		this.#attractModeTime = 0
		this.#titleTime = 0
		this.phase = { kind: 'title' }
		this.phaseChanged.emit(this.phase)
	}
	gameOver() {
		const { game } = this
		if (!game) {
			throw 'No game'
		}
		const gameOverController = new GameOverController(this)
		this.setScreenPhase({
			kind: 'gameover',
			game,
			gameOverController,
		})
		MusicPlayer.play('gameOver')
	}
	nextWave() {
		if (!this.game) {
			throw 'No game'
		}
		this.game.nextWave()
		this.preWave()
	}
	preWave() {
		if (!this.game) {
			throw 'No game'
		}
		MusicPlayer.stop()
		this.setScreenPhase({ kind: 'prewave', wave: this.game.wave ?? 1 })
		this.game.prepareLevel()
		setTimeout(() => {
			this.startLevel()
		}, 2500)
	}
	setScreenPhase(phase: ScreenPhase) {
		if (phase.kind !== 'wave') {
			this.game?.endLevel()
		}
		this.phase = phase
		this.phaseChanged.emit(phase)
	}
	startLevel() {
		const game = this.game
		const level = game?.level
		if (!level) {
			throw 'No game'
		}
		this.mainContainer.setColor(level.backgroundColor)
		this.setScreenPhase({ kind: 'wave' })
		this.waveCleared = false
		MusicPlayer.play('spawn')
		this.mainContainer.showPlayerSpawnAnimation(level).then(() => {
			game.beginLevel()
			if (level.song) {
				MusicPlayer.play(level.song)
			} else {
				MusicPlayer.stop()
			}
		})
	}
	addAnimation(vfxAnimation: VfxAnimation) {
		this.mainContainer.vfxLayer.addAnimation(vfxAnimation)
	}

	#tryShowCutscene() {
		const { game } = this
		if (!game) {
			return false
		}
		if (game.wave === 10) {
			this.#showCutscene('loop1').then(() => {
				this.nextWave()
			})
			return true
		} else if (game.wave === 20) {
			this.#showCutscene('loop2').then(() => this.nextWave())
			return true
		} else if (game.wave === 30) {
			this.#showCutscene(getLoop3Id(game)).then(() => {
				Telemetry.gameCompleted(game.treasures.collectedCount)
				this.setScreenPhase({
					kind: 'victory',
					game,
				})
				MusicPlayer.play('victory')
			})
			return true
		}
		return false
		function getLoop3Id(game: Game): CutsceneId {
			if (game.treasures.allCollected) {
				return 'loop3_best'
			}
			return 'loop3_worst'
		}
	}

	async #showCutscene(id: CutsceneId) {
		this.#cutscene = CutsceneRegistry.create(id, this)
		this.app.stage.addChild(this.#cutscene)
		this.setScreenPhase({
			kind: 'cutscene',
			cutscene: this.#cutscene,
		})
		MusicPlayer.play('cutscene')
		await this.#cutscene.events.finished.listenAsync()
		this.app.stage.removeChild(this.#cutscene)
		this.#cutscene = undefined
	}

	#initGame(wave = 1, attractMode: boolean = false) {
		const game = new Game(wave, attractMode)
		this.game = game
		game.scoreAdded.listen((amount, pos) => {
			if (pos) {
				this.overlayTextController.addFlyingScore(amount, pos)
			}
		})
		game.playerDied.listen(() => {
			Telemetry.playerDied(game.wave)
			if (game.isAttractMode) {
				this.endGame()
			} else if (!game.lives) {
				this.gameOver()
			} else {
				this.preWave()
			}
		})
		game.waveCleared.listen((bonuses) => {
			Telemetry.waveCompleted(game.wave, bonuses.treasureBonus > 0)
			this.setScreenPhase({
				kind: 'postwave',
				wave: game.wave,
				bonuses,
			})
			setTimeout(() => {
				if (this.isTestMode && SINGLE_LEVEL_TEST_MODE) {
					this.preWave()
				} else if (!this.#tryShowCutscene()) {
					this.nextWave()
				}
			}, 4000)
		})
		game.extraLifeGained.listen(() => {
			this.overlayTextController.addFlyingText({
				text: '1UP',
				origin: game.level?.player.xy ?? { x: 0, y: 0 },
				color: 'cyan',
				duration: 2,
			})
		})
		return game
	}
	async #showCutsceneForever(cutscene: CutsceneId) {
		while (true) {
			await this.#showCutscene(cutscene)
		}
	}

	#startAttractMode() {
		MusicPlayer.mute()
		this.#initGame(ATTRACT_MODE_WAVE, true).prepareLevel()
		this.startLevel()
		this.#attractModeTime = 0
	}
}
