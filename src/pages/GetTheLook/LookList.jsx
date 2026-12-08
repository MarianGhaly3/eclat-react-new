// GetTheLook-Looks: the curated looks
import { LOOKS } from '../../data/looks'
import LookRow from './LookRow'

export default function LookList() {
  return (
    <div className="flex flex-col gap-10 py-10 md:gap-16 md:py-16">
      {LOOKS.map((look, index) => <LookRow key={look.id} look={look} index={index} />)}
    </div>
  )
}
