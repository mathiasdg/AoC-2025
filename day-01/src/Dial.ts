import { type BunFile } from 'bun'

export class Dial {
  private position: number
  private zeroCount: number
  private countPassthroughs: boolean

  constructor(initPos: number = 50, countPassthroughs: boolean = false) {
    this.position = initPos
    this.zeroCount = 0
    this.countPassthroughs = countPassthroughs
  }

  rotate(directionStep: string): number {
    const direction = directionStep[0] as 'L' | 'R'
    const steps: number = Number(directionStep.slice(1))
    const startPosition: number = this.position

    if (direction !== 'L' && direction !== 'R') {
      throw new Error(`Invalid direction: ${direction}. Must be 'L' or 'R'`)
    }
    
    if (direction === 'L') {
      this.position = (this.position - steps + 10000 ) % 100
      
      if (startPosition <= steps && this.countPassthroughs && startPosition !== 0) {
        const wraps: number = Math.floor((steps - startPosition - 1) / 100) + 1
        this.zeroCount += wraps

        // handle edge cases where it lands on 0
        if (this.position === 0) {
          this.zeroCount++
        }
      }
    }

    if (direction === 'R') {
      this.position = (this.position + steps) % 100
      
      if (startPosition + steps >= 100 && this.countPassthroughs && startPosition !== 0) {
        const wraps: number = Math.floor((startPosition + steps) / 100)
        this.zeroCount += wraps
      }
    }

    if (!this.countPassthroughs && this.position === 0) {
      this.zeroCount++
    }
    
    return this.position
  }

  async readFromFile(filename: string): Promise<void> {  
    const file: BunFile = Bun.file(filename)
    const text: string = await file.text()
    const steps: string[] = text.trim().split('\n')

    for (const step of steps) {
      this.rotate(step)
    }
  }

  getPosition(): number {
    return this.position
  }

  getZeroCount(): number {
    return this.zeroCount
  }
}
