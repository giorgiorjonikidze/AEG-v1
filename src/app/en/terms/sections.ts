// Section ids + labels for the Terms page, its table of contents and cross-links.
export const SECTIONS = [
  { id: 'about', n: '01', label: 'About us and scope' },
  { id: 'booking', n: '02', label: 'Booking and contract' },
  { id: 'prices', n: '03', label: 'Prices and inclusions' },
  { id: 'payments', n: '04', label: 'Payments and deposits' },
  { id: 'cancellation', n: '05', label: 'If you cancel' },
  { id: 'amendments', n: '06', label: 'Changes and transfers' },
  { id: 'our-cancellation', n: '07', label: 'If we cancel' },
  { id: 'departures', n: '08', label: 'Group size and departures' },
  { id: 'itinerary-changes', n: '09', label: 'Itinerary changes' },
  { id: 'extraordinary', n: '10', label: 'Extraordinary circumstances' },
  { id: 'insurance', n: '11', label: 'Travel insurance' },
  { id: 'health', n: '12', label: 'Health and fitness' },
  { id: 'age', n: '13', label: 'Age and minors' },
  { id: 'risks', n: '14', label: 'Inherent risks' },
  { id: 'guiding', n: '15', label: 'Guiding and safety' },
  { id: 'conduct', n: '16', label: 'Code of conduct' },
  { id: 'self-drive', n: '17', label: 'Self-drive 4×4 expeditions' },
  { id: 'equipment', n: '18', label: 'Equipment' },
  { id: 'accommodation', n: '19', label: 'Accommodation and camping' },
  { id: 'meals', n: '20', label: 'Meals, water and diets' },
  { id: 'transfers', n: '21', label: 'Transfers and punctuality' },
  { id: 'documents', n: '22', label: 'Passports, visas, permits' },
  { id: 'emergencies', n: '23', label: 'Emergencies and rescue' },
  { id: 'liability', n: '24', label: 'Liability' },
  { id: 'suppliers', n: '25', label: 'Third-party suppliers' },
  { id: 'photos', n: '26', label: 'Photos and marketing' },
  { id: 'complaints', n: '27', label: 'Complaints and refunds' },
  { id: 'privacy', n: '28', label: 'Privacy' },
  { id: 'activity-conditions', n: '29', label: 'Activity conditions' },
  { id: 'law', n: '30', label: 'Governing law' },
  { id: 'version', n: '31', label: 'Version and contact' },
] as const

export type SectionId = (typeof SECTIONS)[number]['id']

export const sectionLabel = (id: SectionId) => {
  const s = SECTIONS.find(x => x.id === id)!
  return `Section ${s.n} (${s.label})`
}
