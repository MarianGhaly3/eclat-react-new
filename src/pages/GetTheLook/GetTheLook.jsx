import LookHero from './LookHero'
import LookList from './LookList'
import LookBuild from './LookBuild'

export default function GetTheLook() {
  return (
    <div className="container-x pt-4 md:pt-5">
      <LookHero />
      <LookList />
      <LookBuild />
    </div>
  )
}
