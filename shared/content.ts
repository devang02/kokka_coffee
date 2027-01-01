export interface SiteContent {
  heroTitle: string
  heroSubtitle: string
  storyTitle: string
  storyBody: string
  rooftopTitle: string
  rooftopBody: string
  visitTitle: string
  visitBody: string
  address: string
  hours: string
  email: string
  instagram: string
  mapsUrl: string
}
export const defaults: SiteContent = {
  heroTitle: 'Coffee above the city.',
  heroSubtitle: 'A rooftop coffee house with a timeless spirit.',
  storyTitle: 'Coffee, with intention.',
  storyBody: 'Kokka is a place to pause. A coffee house inspired by the warmth of heritage, the simplicity of thoughtful design, and the pleasure of a moment well spent. From the first sip to the last conversation, our vision is coffee with character.',
  rooftopTitle: 'A little closer to the sky.',
  rooftopBody: 'Six floors above the everyday, a warm, airy space to slow down, read, meet or simply enjoy coffee. Natural textures, white stone, walnut and a signature arc give the rooftop its own quiet character.',
  visitTitle: 'See you above the city.',
  visitBody: 'Our sixth-floor rooftop is taking shape. Location details and opening information will be shared here once confirmed.',
  address: '', hours: '', email: '', instagram: '', mapsUrl: ''
}
export const fields = [
 ['heroTitle','Hero title'],['heroSubtitle','Hero subtitle'],['storyTitle','Story heading'],['storyBody','Story copy'],['rooftopTitle','Rooftop heading'],['rooftopBody','Rooftop copy'],['visitTitle','Visit heading'],['visitBody','Visit copy'],['address','Confirmed address'],['hours','Confirmed opening hours'],['email','Contact email'],['instagram','Instagram profile URL'],['mapsUrl','Map directions URL']
] as const
