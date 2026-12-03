import SiteLayout from '@/layouts/SiteLayout'
import DevFestHero from '@/components/events/DevFestHero'
import DevFestRecap from '@/components/events/DevFestRecap'
import DevFestProgram from '@/components/devfest/program/DevFestProgram'
import DevFestPortal from '@/components/events/DevFestPortal'

/**
 * /events/devfest-2026: relive Michigan DevFest 2026. The event hero up top,
 * then the photo recap, the program (speaker globe, speakers and both days'
 * schedule) in past tense, and the partners and communities at the end.
 */
export default function DevFestArchivePage() {
  return (
    <SiteLayout>
      <DevFestHero />
      <DevFestRecap />
      <DevFestProgram archived />
      <DevFestPortal />
    </SiteLayout>
  )
}
